"use client";

import { MotionConfig } from "framer-motion";
import { useTheme } from "next-themes";
import Grainient from "@/ui/Grainient";
import Stack from "@/ui/Stack";

const BASE = process.env.NODE_ENV === "production" ? "/miruolin" : "";

const PHOTOS = [
  { file: "stack5.webp", alt: "Malibu" },
  { file: "stack4.webp", alt: "Yosemite" },
  { file: "stack3.webp", alt: "Ramen" },
  { file: "stack2.webp", alt: "Toronto" },
  { file: "stack1.webp", alt: "Miruo Lin at Disney" },
].map(({ file, alt }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    key={file}
    src={`${BASE}/images/${file}`}
    alt={alt}
    draggable={false}
    className="pointer-events-none h-full w-full object-cover"
  />
));

export function Banner() {
  const { resolvedTheme } = useTheme();
  const isLight = resolvedTheme === "light";

  return (
    <header id="top" className="relative isolate overflow-x-clip">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-20 [mask-image:linear-gradient(to_bottom,black,transparent)] motion-reduce:hidden"
      >
        <Grainient
          color1={isLight ? "#cad9f8" : "#0c0c0c"}
          color2={isLight ? "#385fbd" : "#7a7979"}
          color3={isLight ? "#f0f5ff" : "#fcf9f9"}
          saturation={isLight ? 1 : 0}
          timeSpeed={0.25}
          warpSpeed={5}
          warpFrequency={5}
          warpStrength={3}
          warpAmplitude={50}
          rotationAmount={300}
          grainAmount={0.05}
          contrast={1.6}
          zoom={1.1}
        />
      </div>
      <div className="mx-auto w-full max-w-4xl px-6 pt-24 sm:pt-30">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-5 pb-10 sm:gap-x-10 sm:pb-12 md:gap-x-16">
          <h1 className="col-span-2 animate-fade-up text-balance font-serif type-display leading-[1.05] tracking-tight text-muted sm:col-span-1 sm:self-end">
            I&rsquo;m <span className="text-fg">Miruo Lin</span>, a{" "}
            <span className="text-fg">software engineer</span> who loves to design.
          </h1>
          <p
            id="about"
            className="col-start-1 row-start-2 max-w-prose scroll-mt-24 animate-fade-up type-body leading-relaxed text-fg/85 [--fade-up-delay:120ms] sm:self-start"
          >
            Talk to me about video games, music production, JDM cars, or Denis Villeneuve movies :)
          </p>
          <div className="col-start-2 row-start-2 mr-3 size-20 animate-fade-up [--fade-up-delay:220ms] min-[375px]:size-24 sm:row-span-2 sm:row-start-1 sm:mr-7 sm:size-40 md:size-48">
            <MotionConfig reducedMotion="user">
              <Stack
                cards={PHOTOS}
                sensitivity={150}
                sendToBackOnClick
                mobileDrag={{ axis: "x", sensitivity: 48 }}
                cycleLabel="Show next photo"
              />
            </MotionConfig>
          </div>
        </div>
      </div>
    </header>
  );
}
