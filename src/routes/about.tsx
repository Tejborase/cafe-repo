import { createFileRoute, Link } from "@tanstack/react-router";
import { Leaf, Wifi, Smartphone, Heart } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { hours, testimonials } from "@/data/cafe";
import cafeInterior from "@/assets/cafe-interior.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our story | Brewista Coffee & Eatery" },
      {
        name: "description",
        content:
          "Brewista started in 2018 as a coffee cart outside the Brooklyn farmers market. Meet the people, the farms, and the room behind the cup.",
      },
      { property: "og:title", content: "Our story | Brewista Coffee & Eatery" },
      {
        property: "og:description",
        content:
          "From a three-square-metre cart in 2018 to a neighbourhood table open all day in Brooklyn.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const values = [
  { icon: Leaf, title: "Ethically sourced", description: "Direct-trade beans from small farms." },
  { icon: Wifi, title: "Work friendly", description: "Fast wifi and plenty of plug sockets." },
  { icon: Smartphone, title: "Order ahead", description: "Skip the queue with pickup ordering." },
  { icon: Heart, title: "Locally loved", description: "Run by neighbours, for neighbours." },
];

function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <PageHeader
          eyebrow="Our story"
          title="A neighbourhood table, open all day"
          description="One grinder, one stubborn belief, and eight years of mornings."
        />

        <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="overflow-hidden rounded-3xl">
            <img
              src={cafeInterior}
              alt="Warm cafe interior with wooden tables and hanging lights"
              width={1280}
              height={800}
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
          <div>
            <p className="leading-relaxed text-muted-foreground">
              Brewista started in 2018 as a three-square-metre cart outside the Brooklyn farmers
              market, one grinder and a very stubborn belief that a good morning starts with a good
              cup.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Today we have a proper shop with room to linger. We source single-origin beans from
              small farms in Ethiopia, Colombia, and Guatemala, roast weekly in small batches, and
              bake everything on the premises before sunrise.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Nine of us run the place. Some of us have been here since the cart. All of us will
              remember your order by the third visit.
            </p>

            <div className="mt-8 rounded-2xl bg-card p-6 shadow-sm">
              <h2 className="font-serif text-lg font-semibold">Opening hours</h2>
              <ul className="mt-4 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                {hours.map((hour) => (
                  <li key={hour.day} className="flex justify-between gap-4">
                    <span className="capitalize">{hour.day}</span>
                    <span className="text-foreground">{hour.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Button variant="cafe" size="lg" className="mt-8" asChild>
              <Link to="/reservation">Reserve your table</Link>
            </Button>
          </div>
        </section>

        <section className="border-y border-border/60 bg-secondary/30">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-accent">
                  <value.icon className="size-6 text-cafe-brown" strokeWidth={1.5} />
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold">{value.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
          <h2 className="mb-10 text-center font-serif text-3xl font-semibold sm:text-4xl">
            What our regulars say
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <figure key={testimonial.name} className="rounded-2xl bg-card p-6 shadow-sm sm:p-8">
                <blockquote className="leading-relaxed">“{testimonial.quote}”</blockquote>
                <figcaption className="mt-6">
                  <p className="font-medium">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}