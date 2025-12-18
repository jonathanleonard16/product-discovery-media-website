"use client";
import BulbIcon from "@/public/icons/bulb";
import HeartIcon from "@/public/icons/heart";
import StarsIcon from "@/public/icons/stars";
import TargetIcon from "@/public/icons/target";
import Image from "next/image";
import { useState } from "react";
import Section from "./section";

function Value({
  payload,
  isActive,
  onClick,
}: {
  payload: { text: string; icon?: React.ReactNode };
  isActive: boolean;
  onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className={`cursor-pointer flex flex-row items-center h-[59px] gap-[15px] first:gap-[10px] px-[20px] rounded-full transition ${isActive ? "bg-gry2 text-black shadow-[0_0_7px_var(--color-gry2)]" : "bg-gry4 hover:bg-gry3 hover:text-black"}`}
    >
      {payload.icon}
      <div className="text-lg font-semibold">{payload.text}</div>
    </div>
  );
}

const values = [
  {
    text: "Designed for Appreciation",
    icon: <StarsIcon />,
    description: (
      <div>
        We believe every product deserves its moment. <br />
        <br /> Our interface is built to slow down the scroll, giving you the
        space to truly appreciate the details and understand the vision behind
        the product.
      </div>
    ),
  },
  {
    text: "Focus on the Value",
    icon: <TargetIcon />,
    description: (
      <div>
        High-resolution imagery and video that puts product presentation first.
        <br />
        <br />
        No distractions, just the product as the creator intended.
      </div>
    ),
  },
  {
    text: "Follow Your Interests",
    icon: <HeartIcon />,
    description: (
      <div>
        Curate your feed by category. <br />
        <br />
        Whether Tech, Home Design, or Outdoor Gear, see only what moves you.
      </div>
    ),
  },
  {
    text: "Meet the Makers",
    icon: <BulbIcon />,
    description: (
      <div>
        Visit Brand Profiles too see their journey, upcoming roadmap, and
        complete collection.
      </div>
    ),
  },
];

export default function ScreenSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <Section id="screen">
      <div className="flex flex-row items-start justify-center gap-15">
        <div
          id="values"
          className="flex flex-col flex-1 gap-[15px] items-end relative top-35"
        >
          {values.map((value, index) => (
            <Value
              onClick={() => setActiveIndex(index)}
              payload={value}
              key={value.text}
              isActive={activeIndex === index}
            />
          ))}
        </div>
        <div id="screen" className="flex-1 flex justify-center select-none">
          <Image src="/pngs/Blue.png" alt="a" width={269.6} height={545.6} />
        </div>
        <div id="description" className="flex-1 relative top-35">
          <div className="text-xl font-semibold">
            {values[activeIndex].description}
          </div>

          <div></div>
        </div>
      </div>
    </Section>
  );
}
