import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getPosts } from "@/sanity/queries";
import { urlForImage } from "@/sanity/image";

export const metadata: Metadata = {
  title: "Cleaning Tips & Insights from Simply Maid",
  description:
    "Cleaning tips, guides, and news from the Simply Maid team serving Tulsa and Bartlesville, OK.",
};

export default async function BlogIndexPage() {
  const posts = await getPosts();

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
      <p className="text-sm font-semibold tracking-wide text-rinse uppercase">
        Blog
      </p>
      <h1 className="mt-3 font-display text-5xl text-ink">
        Cleaning Tips &amp; Insights
      </h1>

      {posts.length > 0 ? (
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group block overflow-hidden rounded-2xl border border-slate/15 bg-white"
            >
              {post.mainImage ? (
                <div className="relative aspect-video">
                  <Image
                    src={urlForImage(post.mainImage).width(600).height(340).url()}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="aspect-video bg-cloud" />
              )}
              <div className="p-5">
                <h2 className="font-display text-lg text-ink group-hover:text-rinse">
                  {post.title}
                </h2>
                {post.excerpt && (
                  <p className="mt-2 line-clamp-3 text-sm text-ink/60">
                    {post.excerpt}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="mt-12 text-ink/60">
          Posts are managed in the CMS — add blog posts in Sanity Studio to
          feature them here.
        </p>
      )}
    </div>
  );
}
