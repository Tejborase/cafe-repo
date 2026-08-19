import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHeader } from "@/components/PageHeader";
import { blogPosts } from "@/data/cafe";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Journal | Brewista Coffee & Eatery" },
      {
        name: "description",
        content:
          "Notes from the roastery and the bakery: why we roast weekly, how the cardamom bun happened, and the farms behind our beans.",
      },
      { property: "og:title", content: "Journal | Brewista Coffee & Eatery" },
      {
        property: "og:description",
        content: "Notes from the Brewista roastery and bakery in Brooklyn.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <PageHeader
          eyebrow="From the counter"
          title="The Brewista journal"
          description="Occasional notes about beans, butter, and the people who grow and bake them."
        />

        <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
          <div className="grid gap-10">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="grid gap-6 overflow-hidden rounded-3xl bg-card shadow-sm sm:grid-cols-[240px_1fr]"
              >
                <img
                  src={post.image}
                  alt={post.title}
                  width={480}
                  height={320}
                  loading="lazy"
                  className="h-full w-full object-cover sm:aspect-auto"
                />
                <div className="p-6 sm:py-8 sm:pr-8">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    {post.date} · {post.readingTime}
                  </p>
                  <h2 className="mt-2 font-serif text-2xl font-semibold leading-snug">
                    {post.title}
                  </h2>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{post.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}