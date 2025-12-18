import CTASection from "./components/ctaSection";
import Hero from "./components/heroSection";
import Screen from "./components/screenSection";
import Value from "./components/valueSection";

export default function Landing() {
  return (
    <main className="px-45">
      <Hero />
      <Screen />
      <Value />
      <CTASection />
    </main>
  );
}
