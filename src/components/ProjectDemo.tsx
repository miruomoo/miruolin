"use client";

import { useEffect, useRef } from "react";

interface ProjectDemoProps {
  projectName: string;
  src: string;
  poster: string;
  width: number;
  height: number;
}

const PLAY_RATIO = 0.5;

export function ProjectDemo({ projectName, src, poster, width, height }: ProjectDemoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      // Pausing only offscreen avoids toggling playback near the start threshold.
      if (!entry.isIntersecting) {
        if (!video.paused) video.pause();
      } else if (entry.intersectionRatio >= PLAY_RATIO && video.paused && !motionPreference.matches) {
        void video.play().catch(() => {
          // Leave the video paused if the browser blocks autoplay.
        });
      }
    }, { threshold: [0, PLAY_RATIO] });

    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  return (
    <video
      ref={videoRef}
      aria-label={`${projectName} demo`}
      className="block h-auto w-full bg-surface"
      src={src}
      poster={poster}
      width={width}
      height={height}
      preload="none"
      muted
      loop
      playsInline
    >
      <a href={src}>Open the {projectName} demo video</a>
    </video>
  );
}
