"use client";

import { useEffect, useRef } from "react";

interface ProjectDemoProps {
  projectName: string;
  src: string;
  poster: string;
  width: number;
  height: number;
}

const VISIBLE_RATIO = 0.5;

export function ProjectDemo({ projectName, src, poster, width, height }: ProjectDemoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let wasVisible = false;
    let resumeOnEnter = true;

    const observer = new IntersectionObserver(([entry]) => {
      const isVisible = entry.intersectionRatio >= VISIBLE_RATIO;
      if (isVisible === wasVisible) return;
      wasVisible = isVisible;

      if (!isVisible) {
        resumeOnEnter = !video.paused;
        video.pause();
      } else if (resumeOnEnter && !motionPreference.matches) {
        void video.play().catch(() => {
          // Leave the video paused if the browser blocks autoplay.
        });
      }
    }, { threshold: VISIBLE_RATIO });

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
