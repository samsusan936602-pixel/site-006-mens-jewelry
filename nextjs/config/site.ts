export const siteConfig = {
  name: "Qelora",
  tagline: "Men's Jewelry & Accessories",
  description: "Refined jewelry and accessories for men who value craftsmanship over trends. Sterling silver, gold vermeil, and full-grain leather — built to last.",
  url: "https://qeloratrading.com",
  email: "support@qeloratrading.com",
  registeredAt: "September 10, 2026",
  address: { street: "60 E S TEMPLE ST STE 400", city: "SALT LAKE CITY", state: "UT", zip: "84111", country: "United States" },
  shipping: { freeThreshold: 50, standardRate: 7.95, expeditedRate: 19.95, overnightRate: 34.95 },
  legal: { companyName: "QELORA TRADING LLC", state: "California", governingLaw: "State of California, United States of America" },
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
