import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { menuItems } from "@/data/cafe";

export const Route = createFileRoute("/menu/$slug")({
  loader: ({ params }) => {
    const item = menuItems.find((entry) => entry.slug === params.slug);
    if (!item) throw notFound();
    return { item };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Item not found | Brewista" }, { name: "robots", content: "noindex" }],
      };
    }
    const { item } = loaderData;
    return {
      meta: [
        { title: `${item.name} | Brewista Coffee & Eatery` },
        { name: "description", content: item.description },
        { property: "og:title", content: `${item.name} | Brewista Coffee & Eatery` },
        { property: "og:description", content: item.description },
        { property: "og:type", content: "website" },
        { property: "og:image", content: item.image },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: item.image },
      ],
    };
  },
  component: MenuItemPage,
  notFoundComponent: MenuItemNotFound,
});

function MenuItemPage() {
  const { item } = Route.useLoaderData();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-4 py-12 md:py-20">
        <Link
          to="/menu"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to menu
        </Link>

        <div className="mt-8 grid items-start gap-10 md:grid-cols-2">
          <div className="overflow-hidden rounded-3xl">
            <img
              src={item.image}
              alt={item.name}
              width={800}
              height={800}
              className="aspect-square w-full object-cover"
            />
          </div>

          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {item.category}
            </p>
            <h1 className="mt-2 font-serif text-4xl font-semibold sm:text-5xl">{item.name}</h1>
            <p className="mt-3 font-serif text-2xl text-cafe-brown">{item.price}</p>
            <p className="mt-6 leading-relaxed text-muted-foreground">{item.description}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="cafe" size="lg">
                Add to order
              </Button>
              <Button variant="cafeOutline" size="lg" asChild>
                <Link to="/reservation">Book a table</Link>
              </Button>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function MenuItemNotFound() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="font-serif text-3xl font-semibold sm:text-4xl">We don’t serve that one</h1>
        <p className="mt-3 text-muted-foreground">
          That item isn’t on the menu right now. Have a look at what is.
        </p>
        <Button variant="cafe" size="lg" className="mt-8" asChild>
          <Link to="/menu">See the menu</Link>
        </Button>
      </main>
      <SiteFooter />
    </div>
  );
}