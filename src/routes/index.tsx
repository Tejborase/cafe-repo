import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import {
  Instagram,
  Star,
  ArrowRight,
  Coffee,
  Utensils,
  Cake,
  Leaf,
  Wifi,
  Smartphone,
  Heart,
} from "lucide-react";
import { specials, hours, testimonials, instagramFeed } from "@/data/cafe";

import heroCappuccino from "@/assets/hero-cappuccino.jpg";
import cafeInterior from "@/assets/cafe-interior.jpg";
import bookTable from "@/assets/book-table.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Brewista Coffee & Eatery | Brooklyn Café" },
      {
        name: "description",
        content:
          "Good coffee, great food, better together. Single-origin beans, fresh pastries, and a warm neighbourhood table open all day in Brooklyn.",
      },
      { property: "og:title", content: "Brewista Coffee & Eatery" },
      {
        property: "og:description",
        content:
          "Good coffee, great food, better together. Single-origin beans, fresh pastries, and a warm neighbourhood table open all day in Brooklyn.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const features = [
  {
    icon: Coffee,
    title: "Small-batch coffee",
    description: "Roasted weekly in 12kg batches, dialled in every morning by hand.",
    cta: "See the menu",
  },
  {
    icon: Utensils,
    title: "All-day breakfast",
    description: "Croissants, cardamom buns and scones baked fresh before sunrise.",
    cta: "See the menu",
  },
  {
    icon: Cake,
    title: "Desserts worth it",
    description: "Sea salt brownies, lemon bars and cookies made in our own kitchen.",
    cta: "See the menu",
  },
];

const values = [
  { icon: Leaf, title: "Ethically sourced", description: "Direct-trade beans from small farms." },
  { icon: Wifi, title: "Work friendly", description: "Fast wifi and plenty of plug sockets." },
  { icon: Smartphone, title: "Order ahead", description: "Skip the queue with pickup ordering." },
  { icon: Heart, title: "Locally loved", description: "Run by neighbours, for neighbours." },
];


function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <SiteHeader />

      <main>
        {/* Hero */}
        <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:grid-cols-2 md:py-20 lg:py-24">
          <div className="max-w-xl">
            <p
              className="mb-4 text-xl text-cafe-brown sm:text-2xl"
              style={{ fontFamily: "var(--font-script)" }}
            >
              Freshly brewed daily
            </p>
            <h1 className="font-serif text-4xl font-semibold leading-[1.1] text-foreground sm:text-5xl lg:text-6xl">
              Every cup tells a warm story
            </h1>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Single-origin beans roasted in small batches, pastries baked before sunrise, and a
              room that invites you to stay a little longer.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button variant="cafe" size="lg" asChild>
                <Link to="/menu" className="group">
                  Explore the menu
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Button>
              <Button variant="cafeOutline" size="lg" asChild>
                <Link to="/reservation">Book a table</Link>
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-3">
              <div className="flex text-cafe-tan">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">
                4.9 average from 1,200+ neighbourhood reviews
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-3xl shadow-xl">
              <img
                src={heroCappuccino}
                alt="Cappuccino with latte art on a warm wooden table"
                width={1024}
                height={1280}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="absolute bottom-5 left-5 rounded-2xl bg-card p-4 shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Today
              </p>
              <p className="mt-0.5 font-serif text-lg font-semibold text-card-foreground">
                Now open until 10:00 pm
              </p>
            </div>
          </div>
        </section>

        {/* Feature cards */}
        <section className="border-y border-border/50 bg-background">
          <div className="mx-auto grid max-w-7xl divide-y divide-border/50 md:grid-cols-3 md:divide-x md:divide-y-0">
            {features.map((feature) => (
              <div key={feature.title} className="group p-6 transition-colors hover:bg-accent/30 sm:p-8">
                <feature.icon className="size-7 text-cafe-brown" strokeWidth={1.5} />
                <h3 className="mt-4 font-serif text-xl font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
                <Link
                  to="/menu"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-cafe-brown hover:underline"
                >
                  {feature.cta}
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Today's specials */}
        <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
          <div className="mb-10 text-center">
            <p
              className="text-lg text-cafe-brown sm:text-xl"
              style={{ fontFamily: "var(--font-script)" }}
            >
              Handpicked for you
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold sm:text-4xl">
              Today’s specials
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {specials.map((item) => (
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
                  <div className="mt-1 flex items-center justify-between">
                    <h3 className="font-serif text-lg font-semibold">{item.name}</h3>
                    <span className="font-medium text-cafe-brown">{item.price}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Story / About */}
        <section className="bg-secondary/30">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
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
              <p
                className="text-lg text-cafe-brown sm:text-xl"
                style={{ fontFamily: "var(--font-script)" }}
              >
                Our story
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
                A neighbourhood table, open all day
              </h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                Brewista started in 2018 as a three-square-metre cart outside the Brooklyn farmers
                market, one grinder and a very stubborn belief that a good morning starts with a
                good cup.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Today we have a proper shop with room to linger. We source single-origin beans from
                small farms in Ethiopia, Colombia, and Guatemala, roast weekly in small batches, and
                bake everything on the premises before sunrise.
              </p>

              <div className="mt-8 rounded-2xl bg-card p-6 shadow-sm">
                <h3 className="font-serif text-lg font-semibold">Opening hours</h3>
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
          </div>
        </section>

        {/* Values */}
        <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="mx-flex mx-auto flex size-12 items-center justify-center rounded-full bg-accent">
                  <value.icon className="size-6 text-cafe-brown" strokeWidth={1.5} />
                </div>
                <h3 className="mt-4 font-serif text-lg font-semibold">{value.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-secondary/30">
          <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
            <div className="mb-10 text-center">
              <p
                className="text-lg text-cafe-brown sm:text-xl"
                style={{ fontFamily: "var(--font-script)" }}
              >
                Kind words
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold sm:text-4xl">
                What our regulars say
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.name}
                  className="rounded-2xl bg-card p-6 shadow-sm sm:p-8"
                >
                  <div className="flex text-cafe-tan">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="size-4 fill-current" />
                    ))}
                  </div>
                  <blockquote className="mt-4 leading-relaxed text-foreground">
                    “{testimonial.quote}”
                  </blockquote>
                  <div className="mt-6">
                    <p className="font-medium text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Instagram feed */}
        <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
          <div className="mb-10 text-center">
            <p
              className="text-lg text-cafe-brown sm:text-xl"
              style={{ fontFamily: "var(--font-script)" }}
            >
              From our table to yours
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold sm:text-4xl">
              Follow @brewista
            </h2>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:gap-4">
            {instagramFeed.map((image, index) => (
              <a
                key={index}
                href="https://instagram.com/"
                target="_blank"
                rel="noreferrer"
                className="group relative aspect-square overflow-hidden rounded-2xl"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  width={300}
                  height={300}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-cafe-espresso/0 transition-colors group-hover:bg-cafe-espresso/30">
                  <Instagram className="size-7 text-white opacity-0 transition-opacity group-hover:opacity-100" />
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Newsletter / Book table split */}
        <section className="bg-cafe-espresso text-cafe-topbar-foreground">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
            <div>
              <p
                className="text-lg text-cafe-tan sm:text-xl"
                style={{ fontFamily: "var(--font-script)" }}
              >
                Brewista club
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold sm:text-4xl">
                Get first dibs on seasonal drinks
              </h2>
              <p className="mt-5 leading-relaxed text-cafe-topbar-foreground/80">
                One short email a month: new roasts, bakery drops, and the odd invitation to a
                cupping session. No spam, ever.
              </p>
              <form
                className="mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
                onSubmit={(e) => e.preventDefault()}
              >
                <Input
                  type="email"
                  placeholder="your@email.com"
                  className="h-11 flex-1 rounded-full border-cafe-topbar-foreground/20 bg-cafe-topbar-foreground/10 px-4 text-cafe-topbar-foreground placeholder:text-cafe-topbar-foreground/50 focus-visible:ring-cafe-tan"
                />
                <Button variant="cafe" className="h-11 px-6" type="submit">
                  Subscribe
                </Button>
              </form>
            </div>

            <div className="overflow-hidden rounded-3xl">
              <img
                src={bookTable}
                alt="Friends sharing coffee and pastries at a cafe table"
                width={1280}
                height={800}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
