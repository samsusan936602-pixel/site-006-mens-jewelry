export const siteConfig = {
  name: "Argent",
  tagline: "Men's Jewelry & Accessories",
  description: "Refined jewelry and accessories for men who value craftsmanship over trends. Sterling silver, gold vermeil, and full-grain leather — built to last.",
  url: "https://argent.co",
  email: "support@argent.co",
  phone: "+1-800-555-0193",
  address: { street: "1800 Vine St, Suite 300", city: "Los Angeles", state: "CA", zip: "90028", country: "United States" },
  shipping: { freeThreshold: 50, standardRate: 7.95, expeditedRate: 19.95, overnightRate: 34.95 },
  legal: { companyName: "Argent Inc.", state: "California", governingLaw: "State of California, United States of America" },
};

export const categories = [
  { id: "necklaces", slug: "necklaces", name: "Necklaces & Pendants", description: "Sterling silver and gold vermeil chains, pendants, and dog tags" },
  { id: "rings", slug: "rings", name: "Rings", description: "Signet rings, bands, and statement pieces in precious metals" },
  { id: "bracelets", slug: "bracelets", name: "Bracelets & Cuffs", description: "Leather cuffs, chain bracelets, and beaded wristwear" },
  { id: "earrings", slug: "earrings", name: "Earrings & Studs", description: "Studs, hoops, and huggies for the modern man" },
  { id: "watches", slug: "watches", name: "Watches", description: "Timepieces and watch accessories" },
  { id: "accessories", slug: "accessories", name: "Accessories", description: "Cufflinks, tie clips, wallets, belts, and leather goods" },
];

export const navLinks = [
  { label: "Necklaces", href: "/shop?cat=necklaces", mega: false },
  { label: "Rings", href: "/shop?cat=rings", mega: false },
  { label: "Bracelets", href: "/shop?cat=bracelets", mega: false },
  { label: "Watches", href: "/shop?cat=watches", mega: false },
  { label: "Shop All", href: "/shop", mega: false },
  { label: "About", href: "/about", mega: false },
];
