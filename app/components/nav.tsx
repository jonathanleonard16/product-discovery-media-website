import Link from "next/link";

export function Navbar() {
  return (
    <aside className="fixed top-0 flex w-full flex-row justify-between pl-20 pr-20 pt-4 text-base font-semibold">
      <div id="left" className="flex flex-row gap-4">
        <Link href="/">Intro</Link>
        <Link href="/blog">Blog</Link>
      </div>

      <div id="right">
        <Link href="/#cta">Join Waitlist</Link>
      </div>
    </aside>
  );
}
