import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Brewista Coffee & Eatery" },
      {
        name: "description",
        content:
          "Questions about catering, private hire, wholesale beans or a lost umbrella? Send the Brewista team a message.",
      },
      { property: "og:title", content: "Contact | Brewista Coffee & Eatery" },
      {
        property: "og:description",
        content: "Get in touch with the Brewista team in Brooklyn.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <PageHeader
          eyebrow="Say hello"
          title="Get in touch"
          description="Catering, private hire, wholesale beans, or a lost umbrella — we read everything."
        />

        <section className="mx-auto grid max-w-6xl items-start gap-10 px-4 py-16 md:grid-cols-[1fr_1.2fr] md:py-24">
          <div className="grid gap-6">
            <div className="flex gap-4">
              <MapPin className="size-5 shrink-0 text-cafe-brown" strokeWidth={1.5} />
              <div>
                <h2 className="font-serif text-lg font-semibold">Visit</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  214 Bedford Avenue, Brooklyn, NY 11249
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Phone className="size-5 shrink-0 text-cafe-brown" strokeWidth={1.5} />
              <div>
                <h2 className="font-serif text-lg font-semibold">Call</h2>
                <p className="mt-1 text-sm text-muted-foreground">(123) 456-7890</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Mail className="size-5 shrink-0 text-cafe-brown" strokeWidth={1.5} />
              <div>
                <h2 className="font-serif text-lg font-semibold">Email</h2>
                <p className="mt-1 text-sm text-muted-foreground">hello@brewista.example</p>
              </div>
            </div>
          </div>

          <form
            className="rounded-3xl bg-card p-6 shadow-sm sm:p-8"
            onSubmit={(event) => {
              event.preventDefault();
              setSent(true);
            }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" required placeholder="Your name" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" required placeholder="you@email.com" />
              </div>
            </div>
            <div className="mt-4 grid gap-2">
              <Label htmlFor="subject">Subject</Label>
              <Input id="subject" name="subject" placeholder="What is this about?" />
            </div>
            <div className="mt-4 grid gap-2">
              <Label htmlFor="message">Message</Label>
              <Textarea id="message" name="message" rows={6} required placeholder="Tell us more" />
            </div>
            <Button variant="cafe" size="lg" type="submit" className="mt-6 w-full sm:w-auto">
              Send message
            </Button>
            {sent && (
              <p className="mt-4 text-sm text-cafe-brown">
                Thanks — we’ll get back to you within a day or two.
              </p>
            )}
          </form>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}