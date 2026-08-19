import { createFileRoute, Link } from "@tanstack/react-router";
import { MapPin, Train, Clock, Phone } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { hours } from "@/data/cafe";
import bookTable from "@/assets/book-table.jpg";

export const Route = createFileRoute("/visit")({
  head: () => ({
    meta: [
      { title: "Visit us | Brewista Coffee & Eatery" },
      {
        name: "description",
        content:
          "Find Brewista at 214 Bedford Avenue, Brooklyn. Opening hours, transit directions, and what to expect when you walk in.",
      },
      { property: "og:title", content: "Visit us | Brewista Coffee & Eatery" },
      {
        property: "og:description",
        content: "214 Bedford Avenue, Brooklyn. Open from 7:00 am, seven days a week.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: VisitPage,
});

function VisitPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <PageHeader
          eyebrow="Come say hello"
          title="Visit the shop"
          description="Two blocks from the L train, with the good window seats on the south wall."
        />

        <section className="mx-auto grid max-w-7xl items-start gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
          <div className="grid gap-6">
            <div className="rounded-2xl bg-card p-6 shadow-sm">
              <MapPin className="size-6 text-cafe-brown" strokeWidth={1.5} />
              <h2 className="mt-3 font-serif text-xl font-semibold">Address</h2>
              <p className="mt-2 text-muted-foreground">
                214 Bedford Avenue
                <br />
                Williamsburg, Brooklyn, NY 11249
              </p>
            </div>

            <div className="rounded-2xl bg-card p-6 shadow-sm">
              <Train className="size-6 text-cafe-brown" strokeWidth={1.5} />
              <h2 className="mt-3 font-serif text-xl font-semibold">Getting here</h2>
              <p className="mt-2 text-muted-foreground">
                L train to Bedford Avenue, then a three-minute walk south. Citi Bike dock on the
                corner of North 6th. Street parking is honest but competitive.
              </p>
            </div>

            <div className="rounded-2xl bg-card p-6 shadow-sm">
              <Clock className="size-6 text-cafe-brown" strokeWidth={1.5} />
              <h2 className="mt-3 font-serif text-xl font-semibold">Opening hours</h2>
              <ul className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
                {hours.map((hour) => (
                  <li key={hour.day} className="flex justify-between gap-4">
                    <span className="capitalize">{hour.day}</span>
                    <span className="text-foreground">{hour.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-card p-6 shadow-sm">
              <Phone className="size-6 text-cafe-brown" strokeWidth={1.5} />
              <h2 className="mt-3 font-serif text-xl font-semibold">Call the shop</h2>
              <p className="mt-2 text-muted-foreground">
                <a href="tel:+11234567890" className="hover:text-foreground">
                  (123) 456-7890
                </a>
              </p>
            </div>
          </div>

          <div>
            <div className="overflow-hidden rounded-3xl">
              <img
                src={bookTable}
                alt="Friends sharing coffee and pastries at a cafe table"
                width={1280}
                height={800}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="cafe" size="lg" asChild>
                <Link to="/reservation">Book a table</Link>
              </Button>
              <Button variant="cafeOutline" size="lg" asChild>
                <Link to="/contact">Contact us</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}