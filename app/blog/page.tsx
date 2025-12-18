import Link from "next/link";
import { mock } from "./mockposts/posts";
import { Post } from "@/lib/utils";
import { ImageCarousel } from "../components/imageCarousel";

function Product({ post }: { post: Post }) {
  return (
    <article
      className="h-screen flex items-center justify-center"
      aria-label={`Review of ${post.product.name}`}
    >
      <div
        id="product"
        className="grid grid-cols-[1fr_auto_1fr] items-center gap-10 w-full h-3/4"
      >
        <div></div>
        <ImageCarousel post={post} />
        <header
          id="product-title"
          className="sticky top-10 flex flex-col gap-3"
        >
          <div id="category" className="text-base font-semibold text-gry3">
            {post.category}
          </div>
          <Link href={`/blog/${post.slug}`}>
            <h2 id="name" className="text-2xl font-semibold hover:underline ">
              {post.product.name}
            </h2>
          </Link>
          <div id="brand" className="text-xl font-semibold">
            {post.product.brand}
          </div>
        </header>
      </div>
    </article>
  );
}

export default function Page() {
  const posts = mock; // mock fetch

  return (
    <main id="scroller" className="px-45">
      {posts.map((post) => (
        <Product key={post.slug} post={post} />
      ))}
    </main>
  );
}
