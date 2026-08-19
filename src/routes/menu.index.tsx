import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHeader } from "@/components/PageHeader";
import { menuCategories, menuItems } from "@/data/cafe";

export const Route = createFileRoute("/menu/")({
  head: () => ({
    meta: [
      { title: "Menu | Brewista Coffee & Eatery" },
      {
        name: "description",
        content:
          "Small-batch coffee, all-day breakfast pastries and house-made desserts. Browse the full Brewista menu with prices.",
      },
      { property: "og:title", content: "Menu | Brewista Coffee & Eatery" },
      {
        property: "og:description",
        content:
          "Small-batch coffee, all-day breakfast pastries and house-made desserts at Brewista in Brooklyn.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <PageHeader
          eyebrow="Baked and brewed here"
          title="The Brewista menu"
          description="Roasted weekly, baked before sunrise. Everything below is made in our own kitchen on Bedford Avenue."
        />

        <div className="mx-auto max-w-7xl px-4 py-16 md:py-20">
          {menuCategories.map((category) => (
            <section key={category} className="mb-16 last:mb-0">
              <h2 className="mb-8 font-serif text-2xl font-semibold sm:text-3xl">{category}</h2>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {menuItems
                  .filter((item) => item.category === category)
                  .map((item) => (
                    <Link
                      key={item.slug}
                      to="/menu/$slug"
                      params={{ slug: item.slug }}
                      className="group overflow-hidden rounded-2xl bg-card shadow-sm transition-shadow hover:shadow-md"
                    >
                      <div className="aspect-square overflow-hidden">
                        <img
                          src={item.image}
                          alt={item.name}
                          width={400}
                          height={400}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-4">
                        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                          {item.category}
                        </p>
                        <div className="mt-1 flex items-baseline justify-between gap-2">
                          <h3 className="font-serif text-lg font-semibold">{item.name}</h3>
                          <span className="font-medium text-cafe-brown">{item.price}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
              </div>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}