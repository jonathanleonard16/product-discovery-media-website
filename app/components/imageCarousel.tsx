"use client";
import { Post } from "@/lib/utils";
import ArrowNext from "@/public/icons/arrowNext";
import ArrowPrev from "@/public/icons/arrowPrev";
import Image from "next/image";
import { useRef, useState } from "react";

export function ImageCarousel({ post }: { post: Post }) {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = (index: number) => {
    const container = carouselRef.current;
    if (!container) return;

    const width = container.offsetWidth;
    container.scrollTo({
      left: width * index,
      behavior: "smooth",
    });
    setActiveIndex(index);
  };

  const handleNext = () => {
    if (activeIndex < post.images.length - 1) {
      scrollToIndex(activeIndex + 1);
    }
  };
  const handlePrev = () => {
    if (activeIndex > 0) {
      scrollToIndex(activeIndex - 1);
    }
  };

  const handleScroll = () => {
    const container = carouselRef.current;
    if (!container) return;

    const index = Math.round(container.scrollLeft / container.offsetWidth);
    setActiveIndex(index);
  };
  return (
    <div className="h-full relative select-none">
      <div
        id="image-carousel"
        ref={carouselRef}
        onScroll={handleScroll}
        className="h-full aspect-square bg-gry3 rounded-[7px] flex flex-row overflow-x-auto border border-gry4 relative no-scrollbar scroll-smooth snap-x snap-mandatory"
      >
        {post.images.map((image, i) => (
          <div
            key={`${post.product.name}${i}`}
            className="min-w-full h-full aspect-square snap-center relative"
          >
            <Image
              src={image}
              alt={`${post.product.name}${i}`}
              fill
              className="object-cover"
              sizes="(max-width: 2000px) 25vw, 50vw"
              priority={i === 0}
            />
          </div>
        ))}
      </div>
      <div
        id="pic-index"
        className="absolute bottom-3 left-[50%] -translate-x-[50%] flex flex-row gap-2"
      >
        {post.images.map((image, i) => (
          <span
            onClick={() => scrollToIndex(i)}
            className={`h-[8px] aspect-square rounded-[100px] shadow shadow-gry3 transition ${i === activeIndex ? "bg-white" : "bg-white/50 hover:bg-white/80"}`}
            key={`${image}${i}`}
          />
        ))}
      </div>
      <div
        id="pic-pager"
        className="flex w-full flex-row justify-between absolute top-[50%] -translate-y-[50%] px-3"
      >
        <button
          id="prev"
          aria-label="previous-image"
          className="bg-gry4/20 hover:bg-gry4/50 transition aspect-square h-7 rounded-full flex justify-center items-center pr-[2px]"
          onClick={handlePrev}
        >
          <ArrowPrev />
        </button>
        <button
          id="next"
          aria-label="next-image"
          className="bg-gry4/20 hover:bg-gry4/50 transition aspect-square h-7 rounded-full flex justify-center items-center pl-[2px]"
          onClick={handleNext}
        >
          <ArrowNext />
        </button>
      </div>
    </div>
  );
}
