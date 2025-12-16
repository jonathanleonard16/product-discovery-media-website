import DoubleArrowDown from "@/public/icons/doubledown";
import Section from "./section";

export default function HeroSection() {
  return (
    <Section id="hero">
      <h1 className="text-3xl font-semibold text-center text-metallic">
        Discover Better. Scroll Less.
      </h1>

      <div className="text-center text-lg mt-[30px] font-semibold">
        A curated space for product discovery.
        <br />
        No chaotic algorithms, just high-quality releases and the stories behind
        the brands.
      </div>
      <div className="flex justify-center relative top-35">
        <span>
          <DoubleArrowDown />
        </span>
      </div>
    </Section>
  );
}
