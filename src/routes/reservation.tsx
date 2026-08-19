import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import bookTable from "@/assets/book-table.jpg";

export const Route = createFileRoute("/reservation")({
  head: () => ({
    meta: [
      { title: "Book a table | Brewista Coffee & Eatery" },
      {
        name: "description",
        content:
          "Reserve a table at Brewista in Brooklyn. Groups of one to twelve, seven days a week, from 7:00 am.",
      },
      { property: "og:title", content: "Book a table | Brewista Coffee & Eatery" },
      {
        property: "og:description",
        content: "Reserve a table at Brewista in Brooklyn, seven days a week from 7:00 am.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReservationPage,
});

function ReservationPage() {
  const [booked, setBooked] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <PageHeader
          eyebrow="Save your seat"
          title="Book a table"
          description="We hold walk-in seats too, but the back table books out fast on weekends."
        />

        <section className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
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

          <form
            className="rounded-3xl bg-card p-6 shadow-sm sm:p-8"
            onSubmit={(event) => {
              event.preventDefault();
              setBooked(true);
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="res-name">Name</Label>
                <Input id="res-name" required placeholder="Your name" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="res-phone">Phone</Label>
                <Input id="res-phone" type="tel" required placeholder="(123) 456-7890" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="res-date">Date</Label>
                <Input id="res-date" type="date" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="res-time">Time</Label>
                <Input id="res-time" type="time" required />
              </div>
              <div className="grid gap-2 sm:col-span-2">
                <Label htmlFor="res-guests">Guests</Label>
                <Input id="res-guests" type="number" min={1} max={12} defaultValue={2} required />
              </div>
            </div>
            <div className="mt-4 grid gap-2">
              <Label htmlFor="res-notes">Anything we should know?</Label>
              <Textarea id="res-notes" rows={4} placeholder="Birthday, allergies, pram space…" />
            </div>
            <Button variant="cafe" size="lg" type="submit" className="mt-6 w-full">
              Request table
            </Button>
            {booked && (
              <p className="mt-4 text-sm text-cafe-brown">
                Table requested — we’ll text you a confirmation shortly.
              </p>
            )}
          </form>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}