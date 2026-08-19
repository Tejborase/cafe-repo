export type MenuItem = {
  slug: string;
  category: string;
  name: string;
  price: string;
  image: string;
  description: string;
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Visit", href: "/visit" },
  { label: "Contact", href: "/contact" },
] as const;

export const menuItems: MenuItem[] = [
  {
    slug: "cappuccino",
    category: "Coffee",
    name: "Cappuccino",
    price: "$4.50",
    image:
      "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=800&h=800&fit=crop&auto=format&q=80",
    description:
      "A double shot of our house espresso under a thick, velvety cap of steamed milk. Balanced, chocolatey, and finished with a heart.",
  },
  {
    slug: "oat-latte",
    category: "Coffee",
    name: "Oat Latte",
    price: "$4.80",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800&h=800&fit=crop&auto=format&q=80",
    description:
      "Silky barista oat milk steamed to 60 degrees and poured over espresso. Naturally sweet with a long, creamy finish.",
  },
  {
    slug: "cold-brew",
    category: "Coffee",
    name: "Cold Brew",
    price: "$5.20",
    image:
      "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=800&h=800&fit=crop&auto=format&q=80",
    description:
      "Steeped for eighteen hours in cold filtered water. Low acidity, high clarity, notes of cocoa and dried fig.",
  },
  {
    slug: "flat-white",
    category: "Coffee",
    name: "Flat White",
    price: "$4.60",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=800&fit=crop&auto=format&q=80",
    description:
      "Ristretto shots with thin microfoam. Stronger and smaller than a latte, and the drink our regulars order by name.",
  },
  {
    slug: "almond-croissant",
    category: "Breakfast",
    name: "Almond Croissant",
    price: "$4.75",
    image:
      "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&h=800&fit=crop&auto=format&q=80",
    description:
      "Yesterday's croissants soaked in rum syrup, filled with frangipane, baked again and dusted with sugar.",
  },
  {
    slug: "cardamom-bun",
    category: "Breakfast",
    name: "Cardamom Bun",
    price: "$4.25",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&h=800&fit=crop&auto=format&q=80",
    description:
      "Hand-knotted enriched dough with freshly ground green cardamom, brushed with vanilla syrup out of the oven.",
  },
  {
    slug: "buttermilk-scone",
    category: "Breakfast",
    name: "Buttermilk Scone",
    price: "$3.90",
    image:
      "https://images.unsplash.com/photo-1568051243851-f9b136146e97?w=800&h=800&fit=crop&auto=format&q=80",
    description:
      "Cold butter, buttermilk and a light hand. Served warm with cultured butter and seasonal jam.",
  },
  {
    slug: "sea-salt-brownie",
    category: "Desserts",
    name: "Sea Salt Brownie",
    price: "$3.50",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800&h=800&fit=crop&auto=format&q=80",
    description:
      "Seventy percent dark chocolate, browned butter, and flaky sea salt on top. Fudgy in the middle, crackly on the lid.",
  },
  {
    slug: "lemon-bar",
    category: "Desserts",
    name: "Lemon Bar",
    price: "$3.75",
    image:
      "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=800&h=800&fit=crop&auto=format&q=80",
    description:
      "Shortbread base with a sharp Amalfi lemon curd set on top. Bright enough to wake you up twice.",
  },
  {
    slug: "matcha-latte",
    category: "Beverages",
    name: "Matcha Latte",
    price: "$6.00",
    image:
      "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=800&h=800&fit=crop&auto=format&q=80",
    description:
      "Ceremonial-grade Uji matcha whisked by hand, poured over milk of your choice. Grassy, sweet, no bitterness.",
  },
  {
    slug: "iced-latte",
    category: "Beverages",
    name: "Iced Latte",
    price: "$5.00",
    image:
      "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=800&h=800&fit=crop&auto=format&q=80",
    description:
      "Espresso poured over cold milk and clear ice. Simple, cold, and exactly what a Brooklyn July needs.",
  },
  {
    slug: "house-hot-chocolate",
    category: "Beverages",
    name: "House Hot Chocolate",
    price: "$5.40",
    image:
      "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=800&h=800&fit=crop&auto=format&q=80",
    description:
      "Real melted dark chocolate stirred into steamed milk with a pinch of salt. Thick, not sweet.",
  },
];

const specialSlugs = [
  "cappuccino",
  "oat-latte",
  "cold-brew",
  "almond-croissant",
  "cardamom-bun",
  "sea-salt-brownie",
  "lemon-bar",
  "matcha-latte",
];

export const specials = menuItems.filter((item) => specialSlugs.includes(item.slug));

export const menuCategories = ["Coffee", "Breakfast", "Desserts", "Beverages"];

export const hours = [
  { day: "monday", time: "7:00 am – 10:00 pm" },
  { day: "tuesday", time: "7:00 am – 10:00 pm" },
  { day: "wednesday", time: "7:00 am – 10:00 pm" },
  { day: "thursday", time: "7:00 am – 10:00 pm" },
  { day: "friday", time: "7:00 am – 11:00 pm" },
  { day: "saturday", time: "8:00 am – 11:00 pm" },
  { day: "sunday", time: "8:00 am – 9:00 pm" },
];

export const testimonials = [
  {
    quote:
      "The flat white here ruined every other coffee shop for me. The staff know my order before I say it.",
    name: "Maya Fernandes",
    role: "Regular since 2021",
  },
  {
    quote:
      "I bring my laptop in every Tuesday. Great wifi, better cardamom buns, and nobody rushes you out.",
    name: "Daniel Okafor",
    role: "Freelance designer",
  },
  {
    quote:
      "We booked the back table for a birthday brunch. Warm room, warm people, unbeatable pastries.",
    name: "Priya Raman",
    role: "Brooklyn local",
  },
];

export const instagramFeed = [
  {
    src: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600&h=600&fit=crop&auto=format&q=80",
    alt: "Iced latte on a marble counter",
  },
  {
    src: "https://images.unsplash.com/photo-1568051243851-f9b136146e97?w=600&h=600&fit=crop&auto=format&q=80",
    alt: "Tray of fresh scones",
  },
  {
    src: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=600&fit=crop&auto=format&q=80",
    alt: "Cardamom buns cooling on a rack",
  },
  {
    src: "https://images.unsplash.com/photo-1521017432531-fbd92d768814?w=600&h=600&fit=crop&auto=format&q=80",
    alt: "Guests at a window table",
  },
  {
    src: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&h=600&fit=crop&auto=format&q=80",
    alt: "Sea salt brownie squares",
  },
  {
    src: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=600&h=600&fit=crop&auto=format&q=80",
    alt: "Iced matcha latte",
  },
  {
    src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=600&fit=crop&auto=format&q=80",
    alt: "Pourover brewing on a scale",
  },
  {
    src: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&h=600&fit=crop&auto=format&q=80",
    alt: "Almond croissants in a basket",
  },
];

export const blogPosts = [
  {
    slug: "why-we-roast-weekly",
    title: "Why we roast weekly instead of monthly",
    date: "12 March 2026",
    readingTime: "4 min read",
    excerpt:
      "Coffee is produce. Here is what happens to a bean in the three weeks after it leaves the drum, and why we would rather sell out than sell old.",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&h=800&fit=crop&auto=format&q=80",
  },
  {
    slug: "the-cardamom-bun-story",
    title: "The cardamom bun that took nine months",
    date: "27 February 2026",
    readingTime: "6 min read",
    excerpt:
      "Our head baker went to Stockholm, came back obsessed, and then spent three quarters of a year arguing with a proofing schedule.",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1200&h=800&fit=crop&auto=format&q=80",
  },
  {
    slug: "meet-our-guatemala-farm",
    title: "Meet the family farm behind our Guatemala lot",
    date: "9 January 2026",
    readingTime: "5 min read",
    excerpt:
      "Finca La Esperanza sits at 1,650 metres in Huehuetenango. We have bought their harvest four years running, and this is what that relationship looks like.",
    image:
      "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=1200&h=800&fit=crop&auto=format&q=80",
  },
];