import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PortableText } from "@portabletext/react";
import { getPosts, getPostBySlug } from "@/sanity/queries";
import { urlForImage } from "@/sanity/image";
import { siteUrl } from "@/lib/site-url";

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
    alternates: { canonical: siteUrl(`/blog/${slug}`) },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 py-16 lg:py-24">
      <h1 className="font-display text-4xl text-ink">{post.title}</h1>
      {post.publishedAt && (
        <p className="mt-3 text-sm text-ink/60">
          {new Date(post.publishedAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </p>
      )}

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
        <div className="mt-10 max-w-[72ch] text-[1.0625rem] leading-8 text-ink/80 [&_a]:font-medium [&_a]:text-rinse [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:leading-tight [&_h2]:text-ink [&_h3]:mt-8 [&_h3]:font-display [&_h3]:text-2xl [&_h3]:leading-tight [&_h3]:text-ink [&_li]:pl-1 [&_ol]:my-6 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_p]:my-6 [&_ul]:my-6 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
          <PortableText value={post.body} />
        </div>
      )}
    </article>
  );
}