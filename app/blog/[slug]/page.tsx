import { CustomMDX } from "@/app/components/mdx";
import { formatDate } from "../../../lib/utils";
import { notFound } from "next/navigation";
import { mock } from "../mockposts/posts";
import { Metadata } from "next";
import Image from "next/image";

function ProductImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div
      id="mock-image"
      className="aspect-square bg-gry3 rounded-[7px] relative overflow-clip border border-gry4"
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 1000px) 100vw, 50vw"
      />
    </div>
  );
}

type Params = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function Blog({ params }: Params) {
  const { slug } = await params;
  const post = mock.find((post) => post.slug === slug);

  if (!post) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: post.product.name,
    brand: {
      "@type": "Brand",
      name: post.product.brand,
    },
    description: post.summary,
    image: post.images,
    review: {
      "@type": "Review",
      author: {
        "@type": "Person",
        name: "Jonathan Harsono",
      },
      reviewBody: post.summary,
    },
  };

  return (
    <article id="blog" className="flex w-dvw">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <aside
        id="images"
        className="pr-5 pl-53 flex-12 flex flex-col gap-7 h-dvh overflow-auto py-17 no-scrollbar"
      >
        {post.images.map((imageUrl, i) => (
          <ProductImage
            src={imageUrl}
            alt={`${post.product.name} product shot ${i}`}
            key={`${post.product.name}${i}`}
          />
        ))}
      </aside>
      <section
        id="text"
        className="pl-5 pr-53 flex-10 h-dvh overflow-auto py-17 no-scrollbar"
      >
        <header id="head">
          <div id="product-title" className="sticky top-10 flex flex-col gap-3">
            <div id="category" className="text-base font-semibold text-gry3">
              {post.category}
            </div>
            <h1 id="name" className="text-2xl font-semibold">
              {post.title}
            </h1>
            <h2 id="brand" className="text-xl font-semibold">
              {post.product.brand}
            </h2>

            <p id="date" className="text-lg">
              {formatDate(post.publishedAt)}
            </p>
          </div>
        </header>
        <div id="markdown" className="mt-10">
          <CustomMDX source={post.content} />
        </div>
      </section>
    </article>
  );
}

export async function generateStaticParams() {
  return mock.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = mock.find((post) => post.slug === slug);
  if (!post) {
    return notFound();
  }

  const { title, summary: description } = post;

  return {
    title,
    description,
    openGraph: {
      title,
      // images: [post.images],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      // images: [ogImage],
    },
  };
}
