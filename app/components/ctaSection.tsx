import Link from "next/link";
import Button from "./button";
import Section from "./section";

export default function CTASection() {
  return (
    <Section id="cta">
      <div className="flex flex-col items-center gap-[72px]">
        <div className="flex flex-col items-center gap-[24px]">
          <h1 className="text-3xl font-semibold text-metallic">
            Join the Waitlist
          </h1>
          <div className="text-center text-lg">
            Become a Founding Member.
            <br />
            Recieve all news, updates, and early access to the beta.
          </div>

          <div className="flex gap-5">
            <input
              type="email"
              className="bg-gry4 px-4 rounded-[7px] py-3 shadow-[inset_0px_3px_3px_rgba(0,0,0,0.25)]"
              placeholder="your@email.com"
            />
            <Button className="button-metallic hover:shadow-[0_0_7px_var(--color-gry2)] active:shadow-[0_0_15px_var(--color-gry2)] transition">
              Join Waitlist
            </Button>
          </div>
        </div>

        <div className="flex flex-col items-center gap-[24px]">
          <div>
            Dive into the stories behind the products that define our standard.
          </div>
          <Link href="/blog">
            <Button>Explore Blog</Button>
          </Link>
        </div>
      </div>
    </Section>
  );
}
