import GlowingSection from "./glowingSection";
import Section from "./section";

function OuterText({
  item,
  className = "",
}: {
  className?: string;
  item: { main: string; sec: string };
}) {
  return (
    <div className={className}>
      <div className="text-xl font-semibold">{item.main}</div>
      <div className="text-lg">{item.sec}</div>
    </div>
  );
}

const outerTexts = [
  {
    main: "Be the first to know",
    sec: "See upcoming releases before everyone else.",
  },
  {
    main: "Find your true audience",
    sec: "Reach people activeley seeking what you create.",
  },
  {
    main: "Encourage Innovation",
    sec: "Back bold new products with your curiosity.",
  },
  {
    main: "Validate your Vision",
    sec: "Test early concepts with real reactions.",
  },
  {
    main: "Explore Fresh Ideas",
    sec: "Discover products outside your usual favorites.",
  },
  {
    main: "Inspire and Be Inspired",
    sec: "Share your work among like‑minded innovators.",
  },
];

export default function ValueSection() {
  return (
    <Section id="value">
      <GlowingSection>
        <OuterText
          item={outerTexts[0]}
          className="w-50 absolute text-center -translate-y-51 -translate-x-52"
        />
        <OuterText
          item={outerTexts[1]}
          className="w-55 absolute text-center -translate-y-51 translate-x-52"
        />
        <OuterText
          item={outerTexts[2]}
          className="w-30 absolute text-center -translate-x-112"
        />
        <OuterText
          item={outerTexts[3]}
          className="w-30 absolute  text-center translate-x-112"
        />
        <OuterText
          item={outerTexts[4]}
          className="w-50 absolute  text-center translate-y-51 -translate-x-52"
        />
        <OuterText
          item={outerTexts[5]}
          className="w-55 absolute text-center translate-y-51 translate-x-52"
        />
      </GlowingSection>
    </Section>
  );
}
