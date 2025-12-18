"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Section from "./section";
import InfiniteImg from "@/public/pngs/Frame 44.png";

export default function GlowingSection({
  children,
}: {
  children: React.ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const timeRef = useRef(0);
  const requestRef = useRef<number>(0);

  const animateIdle = () => {
    if (isHovering || !glowRef.current) return;

    timeRef.current += 0.025;

    const scale = 400;
    const t = timeRef.current;

    const centerX = 750.8 / 2;
    const centerY = 574.5 / 2;

    const x = (scale * Math.cos(t)) / (1 + Math.sin(t) * Math.sin(t));
    const y =
      (scale * Math.cos(t) * Math.sin(t)) / (1 + Math.sin(t) * Math.sin(t));

    glowRef.current.style.setProperty("--x", `${centerX + x}px`);
    glowRef.current.style.setProperty("--y", `${centerY + y}px`);
    glowRef.current.style.opacity = "1"; // Dimmer idle glow

    requestRef.current = requestAnimationFrame(animateIdle);
  };

  useEffect(() => {
    if (!isHovering) {
      requestRef.current = requestAnimationFrame(animateIdle);
    } else {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    }
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isHovering]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current || !glowRef.current) return;

    if (!isHovering) setIsHovering(true);

    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    glowRef.current.style.setProperty("--x", `${x}px`);
    glowRef.current.style.setProperty("--y", `${y}px`);
    glowRef.current.style.opacity = "1";
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
  };

  return (
    <Section id="value">
      <div
        id="value-container"
        className="flex justify-center relative h-2/3 "
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div
          ref={containerRef}
          id="image-container"
          className="inline-flex justify-center items-center relative group select-none"
        >
          <Image src={InfiniteImg} alt="i" width={750.8} height={296} />
          <div
            ref={glowRef}
            className="pointer-events-none absolute inset-0 transition-opacity duration-300 mix-blend-overlay "
            style={{
              background: `radial-gradient(300px circle at var(--x, 50%) var(--y, 50%), white, transparent 70%)`,
            }}
          />
          <div
            id="inner-text"
            className="absolute w-full h-full pointer-events-none"
          >
            <div className="absolute -translate-y-1/2 translate-x-1/2 top-1/2 right-2/9 font-semibold text-2xl">
              Brands
            </div>
            <div className="absolute -translate-y-1/2 -translate-x-1/2 top-1/2 left-2/9 font-semibold text-2xl">
              Users
            </div>
          </div>
        </div>

        <div
          id="outer-text"
          className="absolute w-full h-full flex justify-center items-center pointer-events-none"
        >
          {children}
        </div>
      </div>
    </Section>
  );
}
