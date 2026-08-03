import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { getPosts, getPostBySlug } from "@/sanity/queries";
import { urlForImage } from "@/sanity/image";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.seoTitle || `${post.title} | Simply Maid Blog`,
    description: post.seoDescription || post.excerpt,
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 py-16 lg:py-24">
      {post.publishedAt && (
        <p className="text-sm font-semibold tracking-wide text-rinse uppercase">
          {new Date(post.publishedAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      )}
      <h1 className="mt-3 font-display text-4xl text-ink">{post.title}</h1>

      {post.mainImage && (
        <div className="relative mt-8 aspect-video overflow-hidden rounded-2xl">
          <Image
            src={urlForImage(post.mainImage).width(1200).height(675).url()}
            alt={post.title}
            fill
            className="object-cover"
          />
        </div>
      )}

      {post.body && (
        <div className="prose-content mt-10 space-y-4 text-ink/80">
          <PortableText value={post.body} />
        </div>
      )}
    </article>
  );
}
