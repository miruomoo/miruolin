"use client";

import { useEffect, useRef, useState } from "react";

interface ProjectDemoProps {
  projectName: string;
  src: string;
  poster: string;
  width: number;
  height: number;
}

const PLAY_RATIO = 0.5;
const OFFSCREEN_PAUSE_DELAY_MS = 300;

export function ProjectDemo({ projectName, src, poster, width, height }: ProjectDemoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [readySrc, setReadySrc] = useState<string | null>(null);
  const isReady = readySrc === src;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let pauseTimer: number | undefined;
    let frameCallbackId: number | undefined;
    let cancelled = false;

    function markReady() {
      if (cancelled || !video) return;
      video.removeEventListener("timeupdate", onTimeUpdate);
      setReadySrc(src);
    }

    function onTimeUpdate() {
      if (video && video.currentTime > 0 && video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        markReady();
      }
    }

    function scheduleFrameCheck() {
      if (!video) return;
      frameCallbackId = video.requestVideoFrameCallback((_now, metadata) => {
        if (cancelled) return;
        if (
          video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA &&
          (metadata.presentedFrames >= 2 || metadata.mediaTime > 0)
        ) {
          markReady();
        } else {
          scheduleFrameCheck();
        }
      });
    }

    if (typeof video.requestVideoFrameCallback === "function") {
      scheduleFrameCheck();
    } else {
      video.addEventListener("timeupdate", onTimeUpdate);
    }

    const observer = new IntersectionObserver((entries) => {
      const entry = entries[entries.length - 1];
      window.clearTimeout(pauseTimer);

      if (!entry.isIntersecting) {
        // Briefly leaving the viewport should not cancel pending playback.
        if (!video.paused) {
          pauseTimer = window.setTimeout(() => video.pause(), OFFSCREEN_PAUSE_DELAY_MS);
        }
      } else if (entry.intersectionRatio >= PLAY_RATIO && video.paused && !motionPreference.matches) {
        void video.play().catch(() => {
          // Leave the video paused if the browser blocks autoplay.
        });
      }
    }, { threshold: [0, PLAY_RATIO] });

    observer.observe(video);
    return () => {
      cancelled = true;
      observer.disconnect();
      window.clearTimeout(pauseTimer);
      if (frameCallbackId !== undefined && typeof video.cancelVideoFrameCallback === "function") {
        video.cancelVideoFrameCallback(frameCallbackId);
      }
      video.removeEventListener("timeupdate", onTimeUpdate);
    };
  }, [src]);

  return (
    <div
      className="relative w-full overflow-hidden bg-surface"
      style={{
        aspectRatio: `${width} / ${height}`,
        backgroundImage: `url("${poster}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <video
        ref={videoRef}
        aria-label={`${projectName} demo`}
        className="block h-full w-full transform-gpu object-cover"
        src={src}
        width={width}
        height={height}
        preload="metadata"
        muted
        loop
        playsInline
      >
        <a href={src}>Open the {projectName} demo video</a>
      </video>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={poster}
        alt=""
        aria-hidden="true"
        width={width}
        height={height}
        draggable={false}
        className={`pointer-events-none absolute inset-0 z-10 h-full w-full object-cover transition-opacity duration-150 ease-out motion-reduce:transition-none ${
          isReady ? "opacity-0" : "opacity-100"
        }`}
      />
    </div>
  );
}
