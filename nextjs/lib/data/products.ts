export interface ProductVariant { id: string; title: string; price: number; available: boolean; }
export interface Review { id: string; author: string; rating: number; date: string; title: string; body: string; verified: boolean; }
export interface Product { id: string; title: string; slug: string; description: string; longDescription: string; price: number; images: string[]; category: string; categorySlug: string; tags: string[]; rating: number; reviewCount: number; variants: ProductVariant[]; materials: string[]; specs: Record<string, string>; shippingInfo: string; returnsInfo: string; reviews: Review[]; }
export const products: Product[] = [
  {
    "id": "ojos-pendant-necklace-gold-vermeil-wenamel-linen-w",
    "title": "Ojos Pendant Necklace Gold Vermeil with Enamel Linen with",
    "slug": "ojos-pendant-necklace-gold-vermeil-wenamel-linen-w",
    "description": "Cast an eye on elevated aesthetics with the Ojos Pendant Necklace, our take on the evil eye amulet that originated in ancient Greek times and is said to protect its wearer from nefarious forces. Featu",
    "longDescription": "Cast an eye on elevated aesthetics with the Ojos Pendant Necklace, our take on the evil eye amulet that originated in ancient Greek times and is said to protect its wearer from nefarious forces. Featuring linen-beige enamel, the Ojos Pendant hangs on a 18-inch gold vermeil chain. Availble for women and men. Available with an engraved monogram.",
    "price": 135,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0610_color_linen_01_cdebb827-2d71-4ec3-9091-b9583d564b36.jpg?v=1690996780",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0610_color_linen_02_9897d528-24e2-486a-95de-3ddfe4a41994.jpg?v=1690996777",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0610_color_linen_03.jpg?v=1691221426",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0610_color_linen_05_d1e3feea-0898-4d5f-b1a7-d2689d024366.jpg?v=1690996774",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0610_color_skyblue_01_e717f73f-5c8c-485c-85de-a7b099880e1e.jpg?v=1691222864"
    ],
    "category": "Necklaces & Pendants",
    "categorySlug": "necklaces",
    "tags": [
      "craftsmanship:Generic",
      "discontinued",
      "Enamel",
      "gender:female",
      "Gold"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "ojos-pendant-necklace-gold-vermeil-wenamel-linen-w-v1",
        "title": "Linen / 18 in. / Monogram: No",
        "price": 135,
        "available": false
      },
      {
        "id": "ojos-pendant-necklace-gold-vermeil-wenamel-linen-w-v2",
        "title": "Linen / 18 in. / Monogram: Yes",
        "price": 155,
        "available": false
      },
      {
        "id": "ojos-pendant-necklace-gold-vermeil-wenamel-linen-w-v3",
        "title": "Sky Blue / 18 in. / Monogram: No",
        "price": 135,
        "available": false
      },
      {
        "id": "ojos-pendant-necklace-gold-vermeil-wenamel-linen-w-v4",
        "title": "Sky Blue / 18 in. / Monogram: Yes",
        "price": 155,
        "available": false
      },
      {
        "id": "ojos-pendant-necklace-gold-vermeil-wenamel-linen-w-v5",
        "title": "Green / 18 in. / Monogram: No",
        "price": 135,
        "available": false
      },
      {
        "id": "ojos-pendant-necklace-gold-vermeil-wenamel-linen-w-v6",
        "title": "Green / 18 in. / Monogram: Yes",
        "price": 155,
        "available": false
      },
      {
        "id": "ojos-pendant-necklace-gold-vermeil-wenamel-linen-w-v7",
        "title": "Black / 18 in. / Monogram: No",
        "price": 135,
        "available": true
      },
      {
        "id": "ojos-pendant-necklace-gold-vermeil-wenamel-linen-w-v8",
        "title": "Black / 18 in. / Monogram: Yes",
        "price": 155,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "ojos-pendant-necklace-gold-vermeil-wenamel-green-w",
    "title": "Ojos Pendant Necklace Gold Vermeil with Enamel Green with",
    "slug": "ojos-pendant-necklace-gold-vermeil-wenamel-green-w",
    "description": "Cast an eye on elevated aesthetics with the Ojos Pendant Necklace, our take on the evil eye amulet that originated in ancient Greek times and is said to protect its wearer from nefarious forces. Featu",
    "longDescription": "Cast an eye on elevated aesthetics with the Ojos Pendant Necklace, our take on the evil eye amulet that originated in ancient Greek times and is said to protect its wearer from nefarious forces. Featuring green enamel, the Ojos Pendant hangs on a 18-inch gold vermeil chain. Available for women and men. Available with an engraved monogram.",
    "price": 135,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0610_color_green_01_38cf0c63-4f5d-47ed-9db1-c940dcc34fa2.jpg?v=1690996771",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0610_color_green_02_97098acf-393b-40b4-afac-9805b02192da.jpg?v=1690996610",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0610_color_green_03.jpg?v=1691221414",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0610_color_skyblue_01_f706c33e-05b9-4240-805c-d69c165abb89.jpg?v=1691223225",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0610_color_green_05_fb24a0a4-1e15-4cb0-9656-6f2be64669e8.jpg?v=1690996767"
    ],
    "category": "Necklaces & Pendants",
    "categorySlug": "necklaces",
    "tags": [
      "craftsmanship:Generic",
      "discontinued",
      "Enamel",
      "Final",
      "gender:female"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "ojos-pendant-necklace-gold-vermeil-wenamel-green-w-v1",
        "title": "Green / 18 in. / Monogram: No",
        "price": 135,
        "available": false
      },
      {
        "id": "ojos-pendant-necklace-gold-vermeil-wenamel-green-w-v2",
        "title": "Green / 18 in. / Monogram: Yes",
        "price": 155,
        "available": false
      },
      {
        "id": "ojos-pendant-necklace-gold-vermeil-wenamel-green-w-v3",
        "title": "Sky Blue / 18 in. / Monogram: No",
        "price": 135,
        "available": false
      },
      {
        "id": "ojos-pendant-necklace-gold-vermeil-wenamel-green-w-v4",
        "title": "Sky Blue / 18 in. / Monogram: Yes",
        "price": 155,
        "available": false
      },
      {
        "id": "ojos-pendant-necklace-gold-vermeil-wenamel-green-w-v5",
        "title": "Linen / 18 in. / Monogram: No",
        "price": 135,
        "available": false
      },
      {
        "id": "ojos-pendant-necklace-gold-vermeil-wenamel-green-w-v6",
        "title": "Linen / 18 in. / Monogram: Yes",
        "price": 155,
        "available": false
      },
      {
        "id": "ojos-pendant-necklace-gold-vermeil-wenamel-green-w-v7",
        "title": "Black / 18 in. / Monogram: No",
        "price": 135,
        "available": true
      },
      {
        "id": "ojos-pendant-necklace-gold-vermeil-wenamel-green-w-v8",
        "title": "Black / 18 in. / Monogram: Yes",
        "price": 155,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "ojos-pendant-necklace-gold-vermeil-wenamel-black-w",
    "title": "Ojos Pendant Necklace Gold Vermeil with Enamel Black with",
    "slug": "ojos-pendant-necklace-gold-vermeil-wenamel-black-w",
    "description": "Cast an eye on elevated aesthetics with the Ojos Pendant Necklace, our take on the evil eye amulet that originated in ancient Greek times and is said to protect its wearer from nefarious forces. Featu",
    "longDescription": "Cast an eye on elevated aesthetics with the Ojos Pendant Necklace, our take on the evil eye amulet that originated in ancient Greek times and is said to protect its wearer from nefarious forces. Featuring black enamel, the Ojos Pendant hangs on a 18-inch gold vermeil chain. Available from women and men. Available with an engraved monogram.",
    "price": 135,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0610_color_black_01_9b11644b-5697-4aa4-9df9-b866041a3594.jpg?v=1690996607",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0610_color_black_02_14cca57b-9f6c-471f-bd4e-58ff816825e0.jpg?v=1690996602",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0610_color_black_03.jpg?v=1691221407",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0610_color_skyblue_01_0719ca30-9669-4629-b027-337d56e06816.jpg?v=1691221961",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0610_color_black_05_3e96c08b-c82e-4309-ae08-2d021d68ac30.jpg?v=1690996604"
    ],
    "category": "Necklaces & Pendants",
    "categorySlug": "necklaces",
    "tags": [
      "craftsmanship:Necklaces",
      "discontinued",
      "Enamel",
      "gender:female",
      "Gold"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "ojos-pendant-necklace-gold-vermeil-wenamel-black-w-v1",
        "title": "Black / 18 in. / Monogram: No",
        "price": 135,
        "available": true
      },
      {
        "id": "ojos-pendant-necklace-gold-vermeil-wenamel-black-w-v2",
        "title": "Black / 18 in. / Monogram: Yes",
        "price": 155,
        "available": true
      },
      {
        "id": "ojos-pendant-necklace-gold-vermeil-wenamel-black-w-v3",
        "title": "Sky Blue / 18 in. / Monogram: No",
        "price": 135,
        "available": false
      },
      {
        "id": "ojos-pendant-necklace-gold-vermeil-wenamel-black-w-v4",
        "title": "Sky Blue / 18 in. / Monogram: Yes",
        "price": 155,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "ojos-pendant-necklace-sterling-silver-wenamel-green",
    "title": "Ojos Pendant Necklace Sterling Silver with Enamel Green",
    "slug": "ojos-pendant-necklace-sterling-silver-wenamel-green",
    "description": "Cast an eye on elevated aesthetics with the Ojos Pendant Necklace, our take on the evil eye amulet that originated in ancient Greek times and is said to protect its wearer from nefarious forces. Featu",
    "longDescription": "Cast an eye on elevated aesthetics with the Ojos Pendant Necklace, our take on the evil eye amulet that originated in ancient Greek times and is said to protect its wearer from nefarious forces. Featuring green enamel, the Ojos Pendant hangs on a 21-inch sterling silver chain. \nAvailable for monogram personalization.",
    "price": 175,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0609_color_green_01_a015fa61-a0c5-4547-8819-890f06a49c56.jpg?v=1691177323",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0609_color_green_02_3ceadb1d-759f-4329-81d4-6156916d01fc.jpg?v=1691177497",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0609_color_green_04_4b4a99bb-0e08-433f-99e1-fbcd007e40b1.jpg?v=1691177322",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0609_color_green_03_d5b89bfa-8784-4b33-bfe3-11c3d4fb1aae.jpg?v=1691217100",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0609_color_skyblue_01_6e3c7cde-895f-4d48-8f9e-e2b9e0aa865c.jpg?v=1691217106"
    ],
    "category": "Necklaces & Pendants",
    "categorySlug": "necklaces",
    "tags": [
      "craftsmanship:Generic",
      "discontinued",
      "Enamel",
      "Final",
      "gender:male"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "ojos-pendant-necklace-sterling-silver-wenamel-green-v1",
        "title": "Green / 21 in. / Monogram: No",
        "price": 175,
        "available": true
      },
      {
        "id": "ojos-pendant-necklace-sterling-silver-wenamel-green-v2",
        "title": "Green / 21 in. / Monogram: Yes",
        "price": 195,
        "available": true
      },
      {
        "id": "ojos-pendant-necklace-sterling-silver-wenamel-green-v3",
        "title": "Linen / 21 in. / Monogram: No",
        "price": 175,
        "available": false
      },
      {
        "id": "ojos-pendant-necklace-sterling-silver-wenamel-green-v4",
        "title": "Linen / ancho / Monogram: Yes",
        "price": 195,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "fusion-pendant-necklace-gold-silver",
    "title": "Fusion Pendant Necklace Gold Silver",
    "slug": "fusion-pendant-necklace-gold-silver",
    "description": "The Fusion Pendant Necklace for men, is the perfect accessory you've been searching for. Made with a blend of 14 karat polished gold &amp; sterling silver pendant through the process of mechanical bon",
    "longDescription": "The Fusion Pendant Necklace for men, is the perfect accessory you've been searching for. Made with a blend of 14 karat polished gold &amp; sterling silver pendant through the process of mechanical bonding. It embodies the art of striking simplicity.\n\nAvailable for monogram personalization.",
    "price": 125,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0159_color_polishedgoldsilver_02.jpg?v=1691127098",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0159_color_polishedgoldsilver_01.jpg?v=1691126383",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0159_color_polishedgoldsilver_03.jpg?v=1691156251",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0159_color_polishedgoldsilver_04.jpg?v=1691156257",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0159_color_polishedgoldsilver_05_1.jpg?v=1691045560"
    ],
    "category": "Necklaces & Pendants",
    "categorySlug": "necklaces",
    "tags": [
      "craftsmanship:Generic",
      "discontinued",
      "Final",
      "gender:male",
      "Gold"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "fusion-pendant-necklace-gold-silver-v1",
        "title": "Polished gold/silver / Monogram: No / 24 in.",
        "price": 125,
        "available": false
      },
      {
        "id": "fusion-pendant-necklace-gold-silver-v2",
        "title": "Polished gold/silver / Monogram: Yes / 24 in.",
        "price": 125,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "anchor-necklace-gold-plated",
    "title": "Anchor Necklace Gold Plated",
    "slug": "anchor-necklace-gold-plated",
    "description": "An anchor pendant necklace in gold, one of the original Miansai designs. The polished gold-plated anchor hangs from an oxidized sterling silver chain that pulls over the head, with a nautical shackle",
    "longDescription": "An anchor pendant necklace in gold, one of the original Miansai designs. The polished gold-plated anchor hangs from an oxidized sterling silver chain that pulls over the head, with a nautical shackle detail at the front. The anchor has long stood for steadiness and a sure footing, here with a warm gold finish against the darkened chain. The shank can be monogrammed, making it personal. The contrast of bright gold and oxidized silver gives the piece quiet depth. Wear it on its own or layered with",
    "price": 160,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0006_color_polishedgold_01.jpg?v=1691188300",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0006_color_polishedgold_02.jpg?v=1691132145",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0006_color_polishedgold_02_3073a438-b0ad-4918-9064-88715511eed8.jpg?v=1691188486",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0007_color_polishedrose_01_ddde2915-02cc-4b22-ad16-54dc38d3692a.jpg?v=1691188475",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0007_color_polishedrose_02.jpg?v=1691132133"
    ],
    "category": "Necklaces & Pendants",
    "categorySlug": "necklaces",
    "tags": [
      "craftsmanship:Necklaces",
      "gender:male",
      "Gold",
      "monogram",
      "monogramlimit-3"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "anchor-necklace-gold-plated-v1",
        "title": "Polished Gold / 27 in. / Monogram: Yes",
        "price": 160,
        "available": false
      },
      {
        "id": "anchor-necklace-gold-plated-v2",
        "title": "Polished Gold / 27 in. / Monogram: No",
        "price": 140,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "avi-necklace-sterling-silver-wheishi-beads-green",
    "title": "Avi Necklace Sterling Silver with Heishi Beads Green",
    "slug": "avi-necklace-sterling-silver-wheishi-beads-green",
    "description": "A sterling silver beaded necklace with deep forest green heishi beads and repeating accent stripes of sky blue or black and white. Each stripe falls at regular intervals, offering a clean break agains",
    "longDescription": "A sterling silver beaded necklace with deep forest green heishi beads and repeating accent stripes of sky blue or black and white. Each stripe falls at regular intervals, offering a clean break against the deep green ground. The beads are tube-shaped and hand-strung throughout, giving the strand a smooth, consistent feel. Rich and grounded in tone, the necklace layers naturally with chain or pendant styles or wears well on its own as a standalone piece. The polished silver toggle clasp closes at",
    "price": 145,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-1006_color_greenblue_01.jpg?v=1782264384",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-1006_color_greenblue_02.jpg?v=1782264393",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-1006_color_greenblue_03.jpg?v=1782264399",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-1006_color_greenblack_01.jpg?v=1782264852",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-1006_color_greenblack_02.jpg?v=1782264865"
    ],
    "category": "Necklaces & Pendants",
    "categorySlug": "necklaces",
    "tags": [
      "craftsmanship:Necklaces",
      "gender:male",
      "Silver"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "avi-necklace-sterling-silver-wheishi-beads-green-v1",
        "title": "Green/Blue / 22in.",
        "price": 145,
        "available": true
      },
      {
        "id": "avi-necklace-sterling-silver-wheishi-beads-green-v2",
        "title": "Green/Black / 22in.",
        "price": 145,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "mini-dove-pendant-necklace-wsandenamel-sterling-silver",
    "title": "Mini Dove Pendant Necklace with Sand Enamel Sterling Silver",
    "slug": "mini-dove-pendant-necklace-wsandenamel-sterling-silver",
    "description": "This subtle necklace is handmade in sterling silver and is crafted using special antique reproduction tools to allow for a unique vintage appearance. The pendant features the timeless symbol of peace",
    "longDescription": "This subtle necklace is handmade in sterling silver and is crafted using special antique reproduction tools to allow for a unique vintage appearance. The pendant features the timeless symbol of peace and is clasped on a 24-inch sterling silver chain. It is the epitome of classic made new again.\nAvailable for monogram personalization.",
    "price": 84,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0229_color_sand_01_44b0289b-22d3-42fc-b65a-4b19f85aeaa6.jpg?v=1691202887",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0229_color_sand_02_4da7915e-bef2-4d6a-b0c0-d27fe2e4b9fe.jpg?v=1691203049",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0229_color_sand_03.jpg?v=1691123858",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0229_color_sand_04_aae914c9-f92b-4ac3-acfd-f25b6d3cef6d.jpg?v=1691202884"
    ],
    "category": "Necklaces & Pendants",
    "categorySlug": "necklaces",
    "tags": [
      "craftsmanship:Generic",
      "discontinued",
      "Enamel",
      "Final",
      "gender:male"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "mini-dove-pendant-necklace-wsandenamel-sterling-silver-v1",
        "title": "Sand / 24 in. / Monogram: No",
        "price": 84,
        "available": false
      },
      {
        "id": "mini-dove-pendant-necklace-wsandenamel-sterling-silver-v2",
        "title": "Sand / 24 in. / Monogram: Yes",
        "price": 104,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "hiawatha-pendant-wenamel-necklace-sterling-silver",
    "title": "Hiawatha Pendant with Enamel Necklace Sterling Silver",
    "slug": "hiawatha-pendant-wenamel-necklace-sterling-silver",
    "description": "A sterling silver pendant necklace inspired by Mohawk Chief Hiawatha, symbolizing peace and unification. The detailed bust features hand-applied enamel accents that highlight the craftsmanship and cul",
    "longDescription": "A sterling silver pendant necklace inspired by Mohawk Chief Hiawatha, symbolizing peace and unification. The detailed bust features hand-applied enamel accents that highlight the craftsmanship and cultural significance of the design. Suspended on a 24-inch sterling silver chain, the pendant sits naturally at mid-chest. The polished silver contrasts with the enamel detailing, creating visual depth while maintaining a refined profile. Its substantial weight gives presence without overwhelming. Wor",
    "price": 215,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0342_color_multi_01_1.jpg?v=1691123497",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0342_color_multi_02_1.jpg?v=1691123500",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0342_color_multi_03.jpg?v=1691123494",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0342_color_multi_04.jpg?v=1691123487"
    ],
    "category": "Necklaces & Pendants",
    "categorySlug": "necklaces",
    "tags": [
      "craftsmanship:Necklaces",
      "discontinued",
      "Enamel",
      "Exchange",
      "gender:male"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "hiawatha-pendant-wenamel-necklace-sterling-silver-v1",
        "title": "Multi / 24 in. / Monogram: No",
        "price": 215,
        "available": true
      },
      {
        "id": "hiawatha-pendant-wenamel-necklace-sterling-silver-v2",
        "title": "Multi / 24 in. / Monogram: Yes",
        "price": 235,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "pina-agate-pendant-necklace-sterling-silver",
    "title": "Pina Agate Pendant Necklace Sterling Silver",
    "slug": "pina-agate-pendant-necklace-sterling-silver",
    "description": "Sweeten up your look with our Pina Agate Pendant Necklace, which features the universal symbol of the tropics (a pineapple) at the center of an oval pendant. For a pop of color, we added a green agate",
    "longDescription": "Sweeten up your look with our Pina Agate Pendant Necklace, which features the universal symbol of the tropics (a pineapple) at the center of an oval pendant. For a pop of color, we added a green agate stone. Enjoy the fruits of your labor, and wear them too. \nAvailable for monogram personalization.",
    "price": 135,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0651_color_green_01.jpg?v=1691162384",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0651_color_green_02.jpg?v=1691162377",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0651_color_green_03.jpg?v=1691162386",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0651_color_green_04.jpg?v=1691162382"
    ],
    "category": "Necklaces & Pendants",
    "categorySlug": "necklaces",
    "tags": [
      "craftsmanship:Generic",
      "discontinued",
      "gender:male",
      "monogram",
      "monogramlimit-3"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "pina-agate-pendant-necklace-sterling-silver-v1",
        "title": "Green / 24 in. / Monogram: No",
        "price": 135,
        "available": true
      },
      {
        "id": "pina-agate-pendant-necklace-sterling-silver-v2",
        "title": "Green / 24 in. / Monogram: Yes",
        "price": 155,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "umbra-sapphire-pendant-necklace-gold-vermeil-wenamel-blue",
    "title": "Umbra Sapphire Pendant Necklace Gold Vermeil with Enamel Blue",
    "slug": "umbra-sapphire-pendant-necklace-gold-vermeil-wenamel-blue",
    "description": "The Umbra Sapphire Pendant brings elevated perspective to an everyday look. Eliciting an effortlessly cool vibe with its bold pop of color, the elongated eight-sided pendant is enhanced with a blue en",
    "longDescription": "The Umbra Sapphire Pendant brings elevated perspective to an everyday look. Eliciting an effortlessly cool vibe with its bold pop of color, the elongated eight-sided pendant is enhanced with a blue enamel that features a single sapphire stone at its center. Available for men and women.\nAvailable for monogram personalization.",
    "price": 91,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0545_color_blue_01_fa1e818c-fb2f-4cea-9de3-318b93d2753c.jpg?v=1691165806",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0545_color_blue_02_92af70cd-afb6-443e-a1e9-2f6564d3e83a.jpg?v=1691165812",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0545_color_blue_03.jpg?v=1691151029",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0545_color_blue_05_c02c4f82-a041-489b-a04b-ff0484aad5e7.jpg?v=1691165969"
    ],
    "category": "Necklaces & Pendants",
    "categorySlug": "necklaces",
    "tags": [
      "craftsmanship:Generic",
      "discontinued",
      "Enamel",
      "Final",
      "gender:male"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "umbra-sapphire-pendant-necklace-gold-vermeil-wenamel-blue-v1",
        "title": "Blue / 21 in. / Monogram: No",
        "price": 91,
        "available": false
      },
      {
        "id": "umbra-sapphire-pendant-necklace-gold-vermeil-wenamel-blue-v2",
        "title": "Blue / 21 in. / Monogram: Yes",
        "price": 111,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "dawn-trilogy-pendant-necklace-gold-vermeil-wblackenamel",
    "title": "Dawn Trilogy Pendant Necklace Gold Vermeil with Black Enamel",
    "slug": "dawn-trilogy-pendant-necklace-gold-vermeil-wblackenamel",
    "description": "A gold vermeil pendant necklace that gathers three charms on one chain, an oval medallion engraved with a rising sun, a black-and-white enamel evil eye, and a polished black stone bar. The sun medalli",
    "longDescription": "A gold vermeil pendant necklace that gathers three charms on one chain, an oval medallion engraved with a rising sun, a black-and-white enamel evil eye, and a polished black stone bar. The sun medallion anchors the group with a calm, optimistic motif, while the Ojos evil eye adds its protective symbolism and the dark bar grounds the trio with depth. Together they read as a personal, collected mix. The oval can be monogrammed on the reverse, making it your own. They hang at the chest on a fine Cu",
    "price": 215,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0664_color_black_01_ed4e146d-8997-460b-8143-f6a2b5a248e7.jpg?v=1691165258",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0664_color_black_02_0fda3d5c-5b73-4823-8fdf-3993c3fcbca5.jpg?v=1691164897",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0664_color_black_03.jpg?v=1691224648",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0664_color_black_04_03608697-322e-400a-9fbb-0e74bcde04b0.jpg?v=1691164888"
    ],
    "category": "Necklaces & Pendants",
    "categorySlug": "necklaces",
    "tags": [
      "craftsmanship:Necklaces",
      "Discontinued",
      "Enamel",
      "gender:male",
      "Gold"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "dawn-trilogy-pendant-necklace-gold-vermeil-wblackenamel-v1",
        "title": "Black / 22 in. / Monogram: No",
        "price": 215,
        "available": true
      },
      {
        "id": "dawn-trilogy-pendant-necklace-gold-vermeil-wblackenamel-v2",
        "title": "Black / 22 in. / Monogram: Yes",
        "price": 235,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "ojos-necklace-gold-vermeil-blue-m",
    "title": "Ojos Necklace Gold Vermeil Blue M",
    "slug": "ojos-necklace-gold-vermeil-blue-m",
    "description": "A gold vermeil pendant necklace centered on the evil eye, rendered in concentric rings of navy and white enamel around a deep blue center. The eye, an amulet worn since ancient Greece to guard against",
    "longDescription": "A gold vermeil pendant necklace centered on the evil eye, rendered in concentric rings of navy and white enamel around a deep blue center. The eye, an amulet worn since ancient Greece to guard against ill will, sits in a clean polished frame. Compact and symmetrical, it reads as a quiet talisman rather than a bold statement. The reverse can be monogrammed with up to three initials, making it personal. It hangs from a fine Cuban curb chain at the collar, and the enamel holds its color through reg",
    "price": 135,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0610_color_blue_01_84fc0935-38d8-4319-8ce3-4604d869892c.jpg?v=1691204693",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0610_color_blue_02_e9feaddb-914e-4d0c-b9aa-47bd1ea0aaea.jpg?v=1691204675",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0610_color_blue_04.jpg?v=1691031520",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0610_color_blue_05_badc4f18-01fd-4765-b4a3-fc8e738a5efd.jpg?v=1691204678"
    ],
    "category": "Necklaces & Pendants",
    "categorySlug": "necklaces",
    "tags": [
      "craftsmanship:Necklaces",
      "discontinued",
      "Enamel",
      "gender:male",
      "Gold"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "ojos-necklace-gold-vermeil-blue-m-v1",
        "title": "Blue / 21 in. / Monogram: No",
        "price": 135,
        "available": true
      },
      {
        "id": "ojos-necklace-gold-vermeil-blue-m-v2",
        "title": "Blue / 21 in. / Monogram: Yes",
        "price": 155,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "delano-agate-pendant-necklace-sterling-silver",
    "title": "Delano Agate Pendant Necklace Sterling Silver",
    "slug": "delano-agate-pendant-necklace-sterling-silver",
    "description": "Channeling an era of stylish design, the Art Deco-inspired Delano Agate Pendant Necklace presents a bold yet refined pattern of stacked rectangular green agate stones on a sterling silver pendant. The",
    "longDescription": "Channeling an era of stylish design, the Art Deco-inspired Delano Agate Pendant Necklace presents a bold yet refined pattern of stacked rectangular green agate stones on a sterling silver pendant. The off-center pattern of agate stones brings an unexpected cascade of color, brightening up any outfit. \nAvailable for monogram personalization.",
    "price": 155,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0636_color_green_01_b3a3fee5-7a20-4d3b-a53e-489d71344a01.jpg?v=1691189020",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0636_color_green_02_2c7aa8f2-ebc5-4427-aba1-7cc97d45146b.jpg?v=1691189016",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0636_color_green_03.jpg?v=1691129979",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0636_color_green_04_717363df-b107-45eb-a68c-59d734043e4c.jpg?v=1691189023"
    ],
    "category": "Necklaces & Pendants",
    "categorySlug": "necklaces",
    "tags": [
      "Badge:Limited Release",
      "craftsmanship:Generic",
      "Discontinued",
      "gender:male",
      "monogram"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "delano-agate-pendant-necklace-sterling-silver-v1",
        "title": "Green / 24 in. / Monogram: No",
        "price": 155,
        "available": true
      },
      {
        "id": "delano-agate-pendant-necklace-sterling-silver-v2",
        "title": "Green / 24 in. / Monogram: Yes",
        "price": 175,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "lennox-sodalite-pendant-necklace-sterling-silver-blue",
    "title": "Lennox Sodalite Pendant Necklace Sterling Silver Blue",
    "slug": "lennox-sodalite-pendant-necklace-sterling-silver-blue",
    "description": "A sterling silver pendant necklace with a rectangular sodalite stone held by slim prongs in an open setting. Each stone is natural, so the deep blue and its pale veining vary from piece to piece, no t",
    "longDescription": "A sterling silver pendant necklace with a rectangular sodalite stone held by slim prongs in an open setting. Each stone is natural, so the deep blue and its pale veining vary from piece to piece, no two quite alike. Sodalite has long been associated with calm and clear thinking, woven here into a clean, modern rectangle. The reverse can be monogrammed, making it personal. It hangs at the chest from a sterling silver curb chain. The polished setting holds its brightness through regular wear. Wear",
    "price": 105,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0472_color_blue_01_5033eeda-c728-4ce4-8ed8-e947abde30b5.jpg?v=1691191358",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0472_color_blue_02.jpg?v=1691191354",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0472_color_blue_04.jpg?v=1691080108",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0472_color_blue_04_848e0acf-6426-44a8-b2c1-84a58338d646.jpg?v=1691191360"
    ],
    "category": "Necklaces & Pendants",
    "categorySlug": "necklaces",
    "tags": [
      "craftsmanship:Necklaces",
      "discontinued",
      "Final",
      "gender:male",
      "monogram"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "lennox-sodalite-pendant-necklace-sterling-silver-blue-v1",
        "title": "Blue / 24 in. / Monogram: No",
        "price": 105,
        "available": false
      },
      {
        "id": "lennox-sodalite-pendant-necklace-sterling-silver-blue-v2",
        "title": "Blue / 24 in. / Monogram: Yes",
        "price": 125,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "mini-dove-pendant-necklace-wenamel-sterling-silvergray",
    "title": "Mini Dove Pendant Necklace with Enamel Sterling Silvergray",
    "slug": "mini-dove-pendant-necklace-wenamel-sterling-silvergray",
    "description": "This subtle necklace is handmade in sterling silver and is crafted using special antique reproduction tools to allow for a unique vintage appearance. The pendant features the timeless symbol of peace",
    "longDescription": "This subtle necklace is handmade in sterling silver and is crafted using special antique reproduction tools to allow for a unique vintage appearance. The pendant features the timeless symbol of peace and is clasped on a 24-inch sterling silver chain. It is the epitome of classic made new again.\nAvailable for monogram personalization.",
    "price": 155,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0229_color_gray_01.jpg?v=1691220697",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0229_color_gray_02_094fbf90-0e79-42de-9a9a-11db528d3fa5.jpg?v=1691220703",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0229_color_gray_03_f8a9c023-b842-4172-b644-1daae4c720d6.jpg?v=1691033318",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0229_color_gray_04_08e46cb3-ba0f-4831-9c27-d41508148ad8.jpg?v=1691220701"
    ],
    "category": "Necklaces & Pendants",
    "categorySlug": "necklaces",
    "tags": [
      "craftsmanship:Generic",
      "Discontinued",
      "Enamel",
      "gender:male",
      "monogram"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "mini-dove-pendant-necklace-wenamel-sterling-silvergray-v1",
        "title": "Gray / 24 in. / Monogram: No",
        "price": 155,
        "available": true
      },
      {
        "id": "mini-dove-pendant-necklace-wenamel-sterling-silvergray-v2",
        "title": "Gray / 24 in. / Monogram: Yes",
        "price": 175,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "taurus-nyle-pendant-necklace-sterling-silver",
    "title": "Taurus Nyle Pendant Necklace Sterling Silver",
    "slug": "taurus-nyle-pendant-necklace-sterling-silver",
    "description": "The stars have aligned with our Taurus Nyle Pendant Necklace. Framed by clean beveled edges, the sterling silver piece is for all the Tauruses in your life, dependable, devoted and honest individuals",
    "longDescription": "The stars have aligned with our Taurus Nyle Pendant Necklace. Framed by clean beveled edges, the sterling silver piece is for all the Tauruses in your life, dependable, devoted and honest individuals who appreciate their bull counterpart. What a promising sign of things to come. \nAvailable for monogram personalization.",
    "price": 79,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0585_color_polishedsilver_01_83fe665b-c2c4-4089-a062-74837deec6b2.jpg?v=1690989761",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0585_color_polishedsilver_02.jpg?v=1690989758",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0585_color_polishedsilver_03.jpg?v=1690989756",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0585_color_polishedsilver_05.jpg?v=1690989752"
    ],
    "category": "Necklaces & Pendants",
    "categorySlug": "necklaces",
    "tags": [
      "craftsmanship:Generic",
      "discontinued",
      "Final",
      "gender:male",
      "monogram"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "taurus-nyle-pendant-necklace-sterling-silver-v1",
        "title": "Polished Silver / 21 in. / Monogram: No",
        "price": 79,
        "available": false
      },
      {
        "id": "taurus-nyle-pendant-necklace-sterling-silver-v2",
        "title": "Polished Silver / 21 in. / Monogram: Yes",
        "price": 94,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "argyle-pearl-pendant-necklace-wenamel-gold-vermeil-polished",
    "title": "Argyle Pearl Pendant Necklace with Enamel Gold Vermeil Polished",
    "slug": "argyle-pearl-pendant-necklace-wenamel-gold-vermeil-polished",
    "description": "The Argyle Pearl Pendant is our loose interpretation of vintage lockets from the 1920s. The piece features a low relief embossed chevron linear pattern finished with a pearl embellishment. Made in gol",
    "longDescription": "The Argyle Pearl Pendant is our loose interpretation of vintage lockets from the 1920s. The piece features a low relief embossed chevron linear pattern finished with a pearl embellishment. Made in gold vermeil and light blue enamel. Available with an engraved monogram.",
    "price": 185,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0250_color_lightblue_01_1.jpg?v=1691061027",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0250_color_lightblue_02_583f4375-725f-42a9-939b-357096370060.jpg?v=1691136993",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0250_color_lightblue_03_1.jpg?v=1691061034",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0250_color_lightblue_04.jpg?v=1691166529"
    ],
    "category": "Necklaces & Pendants",
    "categorySlug": "necklaces",
    "tags": [
      "craftsmanship:Necklaces",
      "discontinued",
      "Exchange",
      "gender:female",
      "monogram"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "argyle-pearl-pendant-necklace-wenamel-gold-vermeil-polished-v1",
        "title": "Light Blue / 21 in. / Monogram: No",
        "price": 185,
        "available": true
      },
      {
        "id": "argyle-pearl-pendant-necklace-wenamel-gold-vermeil-polished-v2",
        "title": "Light Blue / 21 in. / Monogram: Yes",
        "price": 205,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "enzo-pendant-necklace-sterling-silver-wblackenamel",
    "title": "Enzo Pendant Necklace Sterling Silver with Black Enamel",
    "slug": "enzo-pendant-necklace-sterling-silver-wblackenamel",
    "description": "A sterling silver pendant necklace with a raised black enamel center set inside a clean rectangular frame. The enamel is ribbed in a soft, hive-like texture that draws on organic forms found in nature",
    "longDescription": "A sterling silver pendant necklace with a raised black enamel center set inside a clean rectangular frame. The enamel is ribbed in a soft, hive-like texture that draws on organic forms found in nature, lifting slightly from the polished silver around it. The contrast of glossy black against bright silver keeps it modern and understated. The reverse can be monogrammed, making it personal. It hangs at the chest from a sterling silver chain, and the enamel holds its color through regular wear. Wear",
    "price": 145,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0649_color_black_01.jpg?v=1691199808",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0649_color_black_02_debfd22b-388b-4332-b148-12eca2aaaef6.jpg?v=1691165620",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0649_color_black_03.jpg?v=1691162024",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/103-0649_color_black_04_80e3c636-63df-40ed-a0be-78e417593aee.jpg?v=1691165611"
    ],
    "category": "Necklaces & Pendants",
    "categorySlug": "necklaces",
    "tags": [
      "craftsmanship:Generic",
      "discontinued",
      "Enamel",
      "gender:male",
      "monogram"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "enzo-pendant-necklace-sterling-silver-wblackenamel-v1",
        "title": "Black / 24 in. / Monogram: No",
        "price": 145,
        "available": false
      },
      {
        "id": "enzo-pendant-necklace-sterling-silver-wblackenamel-v2",
        "title": "Black / 24 in. / Monogram: Yes",
        "price": 165,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "victoria-pendant-necklace-gold-vermeil-wenamel-red",
    "title": "Victoria Pendant Necklace Gold Vermeil with Enamel Red",
    "slug": "victoria-pendant-necklace-gold-vermeil-wenamel-red",
    "description": "The Victoria Pendant Necklace interprets the symbolic phrase \"Love Conquers All\" through the juxtaposition of a rose, dagger and the goddess of victory. Constructed from polished gold vermeil with red",
    "longDescription": "The Victoria Pendant Necklace interprets the symbolic phrase \"Love Conquers All\" through the juxtaposition of a rose, dagger and the goddess of victory. Constructed from polished gold vermeil with red enamel detailing, hanging on a 24-inch chain. Available with an engraved monogram.",
    "price": 91,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0323_color_red_01.jpg?v=1691216387",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0323_color_red_02.jpg?v=1691216374",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0323_color_red_03.jpg?v=1691216384",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/103-0323_color_red_04.jpg?v=1691216547"
    ],
    "category": "Necklaces & Pendants",
    "categorySlug": "necklaces",
    "tags": [
      "craftsmanship:Generic",
      "discontinued",
      "Enamel",
      "Final",
      "gender:male"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "victoria-pendant-necklace-gold-vermeil-wenamel-red-v1",
        "title": "Red / 24 in. / Monogram: No",
        "price": 91,
        "available": false
      },
      {
        "id": "victoria-pendant-necklace-gold-vermeil-wenamel-red-v2",
        "title": "Red / 24 in. / Monogram: Yes",
        "price": 111,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "heart-signet-ring-gold-vermeil-polished-gold",
    "title": "Heart Signet Ring Gold Vermeil Polished Gold",
    "slug": "heart-signet-ring-gold-vermeil-polished-gold",
    "description": "A gold vermeil signet ring with a smooth, heart-shaped face and a high-polish finish. The face is flat and completely unadorned. With no engraving or stone, the shape itself carries the design. The ba",
    "longDescription": "A gold vermeil signet ring with a smooth, heart-shaped face and a high-polish finish. The face is flat and completely unadorned. With no engraving or stone, the shape itself carries the design. The band tapers cleanly into the face, keeping the silhouette clean, continuous, and intentional. Comfortable weight on the finger with a quiet, settled presence that reads clearly without being decorative. Wears well alone as a signature piece or layered with other gold rings for a more considered stack.",
    "price": 165,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0636_color_polishedgold_01.jpg?v=1762961948",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0636_color_polishedgold_03.jpg?v=1762961949",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0636_color_polishedgold_02.jpg?v=1762961948"
    ],
    "category": "Rings",
    "categorySlug": "rings",
    "tags": [
      "craftsmanship:Rings",
      "gender:female",
      "Gold",
      "monogram",
      "monogramlimit-3"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "heart-signet-ring-gold-vermeil-polished-gold-v1",
        "title": "Polished Gold / 3 / Monogram: No",
        "price": 165,
        "available": true
      },
      {
        "id": "heart-signet-ring-gold-vermeil-polished-gold-v2",
        "title": "Polished Gold / 3 / Monogram: Yes",
        "price": 185,
        "available": true
      },
      {
        "id": "heart-signet-ring-gold-vermeil-polished-gold-v3",
        "title": "Polished Gold / 4 / Monogram: No",
        "price": 165,
        "available": true
      },
      {
        "id": "heart-signet-ring-gold-vermeil-polished-gold-v4",
        "title": "Polished Gold / 4 / Monogram: Yes",
        "price": 185,
        "available": true
      },
      {
        "id": "heart-signet-ring-gold-vermeil-polished-gold-v5",
        "title": "Polished Gold / 5 / Monogram: No",
        "price": 165,
        "available": true
      },
      {
        "id": "heart-signet-ring-gold-vermeil-polished-gold-v6",
        "title": "Polished Gold / 5 / Monogram: Yes",
        "price": 185,
        "available": true
      },
      {
        "id": "heart-signet-ring-gold-vermeil-polished-gold-v7",
        "title": "Polished Gold / 6 / Monogram: No",
        "price": 165,
        "available": true
      },
      {
        "id": "heart-signet-ring-gold-vermeil-polished-gold-v8",
        "title": "Polished Gold / 6 / Monogram: Yes",
        "price": 185,
        "available": true
      },
      {
        "id": "heart-signet-ring-gold-vermeil-polished-gold-v9",
        "title": "Polished Gold / 7 / Monogram: No",
        "price": 165,
        "available": true
      },
      {
        "id": "heart-signet-ring-gold-vermeil-polished-gold-v10",
        "title": "Polished Gold / 7 / Monogram: Yes",
        "price": 185,
        "available": true
      },
      {
        "id": "heart-signet-ring-gold-vermeil-polished-gold-v11",
        "title": "Polished Gold / 8 / Monogram: No",
        "price": 165,
        "available": false
      },
      {
        "id": "heart-signet-ring-gold-vermeil-polished-gold-v12",
        "title": "Polished Gold / 8 / Monogram: Yes",
        "price": 185,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "green-eye-ring-sterling-silver-wenamel-green",
    "title": "Green Eye Ring Sterling Silver with Enamel Green",
    "slug": "green-eye-ring-sterling-silver-wenamel-green",
    "description": "A sterling silver band with a soft scalloped profile, ringed with repeating evil eye motifs in green and white enamel. Each eye is a small target of color set into the curves, a centuries-old symbol b",
    "longDescription": "A sterling silver band with a soft scalloped profile, ringed with repeating evil eye motifs in green and white enamel. Each eye is a small target of color set into the curves, a centuries-old symbol believed to guard against bad luck and negative energy. The wavy edge and bright polished silver keep the design playful rather than heavy. Solid sterling silver gives it an even, comfortable feel on the finger. The pattern continues the full way around, so the eyes show from every angle. A protectiv",
    "price": 165,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0967_color_green_01.jpg?v=1755042060",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0967_color_green_02.jpg?v=1755042061",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0967_color_green_03.jpg?v=1755042064"
    ],
    "category": "Rings",
    "categorySlug": "rings",
    "tags": [
      "craftsmanship:Rings",
      "gender:male",
      "monogram",
      "monogramlimit-3",
      "Silver"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "green-eye-ring-sterling-silver-wenamel-green-v1",
        "title": "Green / 8 / Monogram: No",
        "price": 165,
        "available": true
      },
      {
        "id": "green-eye-ring-sterling-silver-wenamel-green-v2",
        "title": "Green / 8 / Monogram: Yes",
        "price": 185,
        "available": true
      },
      {
        "id": "green-eye-ring-sterling-silver-wenamel-green-v3",
        "title": "Green / 9 / Monogram: No",
        "price": 165,
        "available": true
      },
      {
        "id": "green-eye-ring-sterling-silver-wenamel-green-v4",
        "title": "Green / 9 / Monogram: Yes",
        "price": 185,
        "available": true
      },
      {
        "id": "green-eye-ring-sterling-silver-wenamel-green-v5",
        "title": "Green / 10 / Monogram: No",
        "price": 165,
        "available": true
      },
      {
        "id": "green-eye-ring-sterling-silver-wenamel-green-v6",
        "title": "Green / 10 / Monogram: Yes",
        "price": 185,
        "available": true
      },
      {
        "id": "green-eye-ring-sterling-silver-wenamel-green-v7",
        "title": "Green / 11 / Monogram: No",
        "price": 165,
        "available": true
      },
      {
        "id": "green-eye-ring-sterling-silver-wenamel-green-v8",
        "title": "Green / 11 / Monogram: Yes",
        "price": 185,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "locket-signet-ring-sterling-silver-polished-silver",
    "title": "Locket Signet Ring Sterling Silver Polished Silver",
    "slug": "locket-signet-ring-sterling-silver-polished-silver",
    "description": "The Locket Signet Ring looks like a clean round signet until the face lifts open on a hidden hinge. Underneath sits a small concealed compartment, a private space for a photo, a note, or whatever you",
    "longDescription": "The Locket Signet Ring looks like a clean round signet until the face lifts open on a hidden hinge. Underneath sits a small concealed compartment, a private space for a photo, a note, or whatever you choose to keep close. Closed, it reads as a smooth polished silver signet with a broad face made to be monogrammed or engraved. Solid sterling silver gives it real weight and a seamless, secretive finish. Tapered shoulders keep the classic signet silhouette intact. A silver signet that holds more th",
    "price": 225,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0644_color_polishedsilver_01.jpg?v=1741970576",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0644_color_polishedsilver_02.jpg?v=1741970578",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0644_color_polishedsilver_03.jpg?v=1741970578",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0644_color_polishedsilver_04.jpg?v=1741970578",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0644_color_polishedsilver_05.jpg?v=1741970581"
    ],
    "category": "Rings",
    "categorySlug": "rings",
    "tags": [
      "Badge:Limited Release",
      "craftsmanship:Signet",
      "gender:male",
      "monogram",
      "monogramlimit-3"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "locket-signet-ring-sterling-silver-polished-silver-v1",
        "title": "Polished Silver / 9 / Monogram: No",
        "price": 225,
        "available": true
      },
      {
        "id": "locket-signet-ring-sterling-silver-polished-silver-v2",
        "title": "Polished Silver / 9 / Monogram: Yes",
        "price": 245,
        "available": true
      },
      {
        "id": "locket-signet-ring-sterling-silver-polished-silver-v3",
        "title": "Polished Silver / 10 / Monogram: No",
        "price": 225,
        "available": true
      },
      {
        "id": "locket-signet-ring-sterling-silver-polished-silver-v4",
        "title": "Polished Silver / 10 / Monogram: Yes",
        "price": 245,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "6mm-axel-ring-sterling-silver-polished-silver",
    "title": "6mm Axel Ring Sterling Silver Polished Silver",
    "slug": "6mm-axel-ring-sterling-silver-polished-silver",
    "description": "A wide sterling silver band wrapped in fine vertical ridges that run the full way around, a texture echoing the machined metalwork of the early Industrial Age. The fluting plays with the light as the",
    "longDescription": "A wide sterling silver band wrapped in fine vertical ridges that run the full way around, a texture echoing the machined metalwork of the early Industrial Age. The fluting plays with the light as the hand moves, giving the silver real depth you can feel as well as see. Inside, the band stays smooth and polished against the finger. Solid sterling silver keeps the surface bright between the grooves. Its broader profile makes a clear statement while sitting flat and comfortable. Substantial without",
    "price": 215,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0587_color_polishedsilver_01.jpg?v=1732235578",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0587_color_polishedsilver_02.jpg?v=1732235580",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0587_color_polishedsilver_03.jpg?v=1732235577"
    ],
    "category": "Rings",
    "categorySlug": "rings",
    "tags": [
      "craftsmanship:Rings",
      "gender:male",
      "monogram",
      "monogramlimit-3",
      "Silver"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "6mm-axel-ring-sterling-silver-polished-silver-v1",
        "title": "Polished Silver / 8 / Monogram: No",
        "price": 215,
        "available": true
      },
      {
        "id": "6mm-axel-ring-sterling-silver-polished-silver-v2",
        "title": "Polished Silver / 8 / Monogram: Yes",
        "price": 235,
        "available": true
      },
      {
        "id": "6mm-axel-ring-sterling-silver-polished-silver-v3",
        "title": "Polished Silver / 9 / Monogram: No",
        "price": 215,
        "available": true
      },
      {
        "id": "6mm-axel-ring-sterling-silver-polished-silver-v4",
        "title": "Polished Silver / 9 / Monogram: Yes",
        "price": 235,
        "available": true
      },
      {
        "id": "6mm-axel-ring-sterling-silver-polished-silver-v5",
        "title": "Polished Silver / 10 / Monogram: No",
        "price": 215,
        "available": true
      },
      {
        "id": "6mm-axel-ring-sterling-silver-polished-silver-v6",
        "title": "Polished Silver / 10 / Monogram: Yes",
        "price": 235,
        "available": true
      },
      {
        "id": "6mm-axel-ring-sterling-silver-polished-silver-v7",
        "title": "Polished Silver / 11 / Monogram: No",
        "price": 215,
        "available": true
      },
      {
        "id": "6mm-axel-ring-sterling-silver-polished-silver-v8",
        "title": "Polished Silver / 11 / Monogram: Yes",
        "price": 235,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "4mm-agate-band-sterling-silver-wbaguette-green",
    "title": "4mm Agate Band Sterling Silver with Baguette Green",
    "slug": "4mm-agate-band-sterling-silver-wbaguette-green",
    "description": "A flat sterling silver band set with a single green agate baguette standing upright at the front. The deep green reads organic and earthy against the polished silver, a stone often linked to grounding",
    "longDescription": "A flat sterling silver band set with a single green agate baguette standing upright at the front. The deep green reads organic and earthy against the polished silver, a stone often linked to grounding and balance. Set flush into the surface, the baguette keeps the band smooth and uninterrupted. Solid sterling silver gives it an even, bright finish. Its narrow profile makes it easy to layer with plain bands or wear alone for a touch of color. A clean everyday silver ring with a quiet, natural det",
    "price": 250,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0624_color_green_01.jpg?v=1755101215",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0624_color_green_02.jpg?v=1755101216",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0624_color_green_03.jpg?v=1755101218"
    ],
    "category": "Rings",
    "categorySlug": "rings",
    "tags": [
      "craftsmanship:Rings",
      "gender:male",
      "monogram",
      "monogramlimit-3",
      "Silver"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "4mm-agate-band-sterling-silver-wbaguette-green-v1",
        "title": "Green / 8 / Monogram: No",
        "price": 250,
        "available": true
      },
      {
        "id": "4mm-agate-band-sterling-silver-wbaguette-green-v2",
        "title": "Green / 8 / Monogram: Yes",
        "price": 270,
        "available": true
      },
      {
        "id": "4mm-agate-band-sterling-silver-wbaguette-green-v3",
        "title": "Green / 9 / Monogram: No",
        "price": 250,
        "available": true
      },
      {
        "id": "4mm-agate-band-sterling-silver-wbaguette-green-v4",
        "title": "Green / 9 / Monogram: Yes",
        "price": 270,
        "available": true
      },
      {
        "id": "4mm-agate-band-sterling-silver-wbaguette-green-v5",
        "title": "Green / 10 / Monogram: No",
        "price": 250,
        "available": true
      },
      {
        "id": "4mm-agate-band-sterling-silver-wbaguette-green-v6",
        "title": "Green / 10 / Monogram: Yes",
        "price": 270,
        "available": true
      },
      {
        "id": "4mm-agate-band-sterling-silver-wbaguette-green-v7",
        "title": "Green / 11 / Monogram: No",
        "price": 250,
        "available": true
      },
      {
        "id": "4mm-agate-band-sterling-silver-wbaguette-green-v8",
        "title": "Green / 11 / Monogram: Yes",
        "price": 270,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "lennox-onyx-ring-gold-vermeil",
    "title": "Lennox Onyx Ring Gold Vermeil",
    "slug": "lennox-onyx-ring-gold-vermeil",
    "description": "A gold vermeil signet ring built around a rectangular black onyx stone set horizontally across a flat polished band. The onyx reads as a clean, dark anchor against the warm gold surround, its smooth s",
    "longDescription": "A gold vermeil signet ring built around a rectangular black onyx stone set horizontally across a flat polished band. The onyx reads as a clean, dark anchor against the warm gold surround, its smooth surface contrasting the bright finish of the band. Sharp edges and a flat profile keep the silhouette restrained while the stone holds visual weight. Substantial enough to wear solo, refined enough to layer with other signet styles or chains. Its low-profile shape and gemstone face work across casual",
    "price": 215,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/products/104-0363_color_goldvermeilblack_01.jpg?v=1691148160",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/104-0363_color_goldvermeilblack_02.jpg?v=1691148167",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/104-0363_color_goldvermeilblack_03.jpg?v=1691148172"
    ],
    "category": "Rings",
    "categorySlug": "rings",
    "tags": [
      "Badge:Limited Release",
      "craftsmanship:Rings",
      "discontinued",
      "gender:male",
      "Gold"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "lennox-onyx-ring-gold-vermeil-v1",
        "title": "Gold Vermeil/Black / 5",
        "price": 215,
        "available": true
      },
      {
        "id": "lennox-onyx-ring-gold-vermeil-v2",
        "title": "Gold Vermeil/Black / 6",
        "price": 215,
        "available": true
      },
      {
        "id": "lennox-onyx-ring-gold-vermeil-v3",
        "title": "Gold Vermeil/Black / 7",
        "price": 215,
        "available": false
      },
      {
        "id": "lennox-onyx-ring-gold-vermeil-v4",
        "title": "Gold Vermeil/Black / 8",
        "price": 215,
        "available": false
      },
      {
        "id": "lennox-onyx-ring-gold-vermeil-v5",
        "title": "Gold Vermeil/Black / 9",
        "price": 215,
        "available": false
      },
      {
        "id": "lennox-onyx-ring-gold-vermeil-v6",
        "title": "Gold Vermeil/Black / 10",
        "price": 215,
        "available": false
      },
      {
        "id": "lennox-onyx-ring-gold-vermeil-v7",
        "title": "Gold Vermeil/Black / 11",
        "price": 215,
        "available": false
      },
      {
        "id": "lennox-onyx-ring-gold-vermeil-v8",
        "title": "Gold Vermeil/Black / 12",
        "price": 215,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "6mm-axel-ring-gold-vermeil-polished-gold",
    "title": "6mm Axel Ring Gold Vermeil Polished Gold",
    "slug": "6mm-axel-ring-gold-vermeil-polished-gold",
    "description": "A wide gold vermeil band wrapped in fine vertical ridges that run the full way around, a texture echoing the machined metalwork of the early Industrial Age. The fluting plays with the light as the han",
    "longDescription": "A wide gold vermeil band wrapped in fine vertical ridges that run the full way around, a texture echoing the machined metalwork of the early Industrial Age. The fluting plays with the light as the hand moves, giving the gold real depth you can feel as well as see. Inside, the band stays smooth and polished against the finger. Sterling silver beneath the plating keeps the surface bright between the grooves. Its broader profile makes a clear statement while sitting flat and comfortable. Substantia",
    "price": 225,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0594_color_polishedgold_01.jpg?v=1732235579",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0594_color_polishedgold_02.jpg?v=1732235582",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0594_color_polishedgold_03.jpg?v=1732235580"
    ],
    "category": "Rings",
    "categorySlug": "rings",
    "tags": [
      "craftsmanship:Rings",
      "gender:male",
      "Gold",
      "monogram",
      "monogramlimit-3"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "6mm-axel-ring-gold-vermeil-polished-gold-v1",
        "title": "Polished Gold / 8 / Monogram: No",
        "price": 225,
        "available": false
      },
      {
        "id": "6mm-axel-ring-gold-vermeil-polished-gold-v2",
        "title": "Polished Gold / 8 / Monogram: Yes",
        "price": 245,
        "available": false
      },
      {
        "id": "6mm-axel-ring-gold-vermeil-polished-gold-v3",
        "title": "Polished Gold / 9 / Monogram: No",
        "price": 225,
        "available": true
      },
      {
        "id": "6mm-axel-ring-gold-vermeil-polished-gold-v4",
        "title": "Polished Gold / 9 / Monogram: Yes",
        "price": 245,
        "available": true
      },
      {
        "id": "6mm-axel-ring-gold-vermeil-polished-gold-v5",
        "title": "Polished Gold / 10 / Monogram: No",
        "price": 225,
        "available": true
      },
      {
        "id": "6mm-axel-ring-gold-vermeil-polished-gold-v6",
        "title": "Polished Gold / 10 / Monogram: Yes",
        "price": 245,
        "available": true
      },
      {
        "id": "6mm-axel-ring-gold-vermeil-polished-gold-v7",
        "title": "Polished Gold / 11 / Monogram: No",
        "price": 225,
        "available": true
      },
      {
        "id": "6mm-axel-ring-gold-vermeil-polished-gold-v8",
        "title": "Polished Gold / 11 / Monogram: Yes",
        "price": 245,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "echo-emerald-ring-14k-gold",
    "title": "Echo Emerald Ring 14k Gold",
    "slug": "echo-emerald-ring-14k-gold",
    "description": "The women's Echo Ring, with its five stones, is a graceful reminder that unconditional love awaits. Choose from either emerald or chalcedony stones, which are highlighted here against a 14k yellow gol",
    "longDescription": "The women's Echo Ring, with its five stones, is a graceful reminder that unconditional love awaits. Choose from either emerald or chalcedony stones, which are highlighted here against a 14k yellow gold band. Expertly crafted, the five diamond-shaped stones feature sizes that crescendo to the center. Available in 14k gold with emeralds or 14k gold with chalcedony stones.",
    "price": 300,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/products/104-0383_color_polishedgoldchalcedony_01_6dcf07a4-db4f-4fe2-b9a7-04aea93895af.jpg?v=1691164532",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/104-0383_color_polishedgoldchalcedony_02_d1921288-ef69-4c4f-9271-c4de0509100c.jpg?v=1691164529",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/104-0383_color_polishedgoldchalcedony_03_64d46895-c308-4726-9e51-879f7c12ef96.jpg?v=1691164362",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/104-0433_color_polishedgoldemeralds_01.jpg?v=1691164349",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/104-0433_color_polishedgoldemeralds_02.jpg?v=1691164541"
    ],
    "category": "Rings",
    "categorySlug": "rings",
    "tags": [
      "14k",
      "Badge:Limited Edition",
      "craftsmanship:Fine",
      "discontinued",
      "Emeralds"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "echo-emerald-ring-14k-gold-v1",
        "title": "Polished Gold/Emeralds / 8",
        "price": 300,
        "available": true
      },
      {
        "id": "echo-emerald-ring-14k-gold-v2",
        "title": "Polished Gold/Emeralds / 7",
        "price": 300,
        "available": false
      },
      {
        "id": "echo-emerald-ring-14k-gold-v3",
        "title": "Polished Gold/Emeralds / 6",
        "price": 300,
        "available": false
      },
      {
        "id": "echo-emerald-ring-14k-gold-v4",
        "title": "Polished Gold/Emeralds / 5",
        "price": 300,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "blue-eye-ring-gold-vermeil-wenamel-blue",
    "title": "Blue Eye Ring Gold Vermeil with Enamel Blue",
    "slug": "blue-eye-ring-gold-vermeil-wenamel-blue",
    "description": "A men's gold vermeil ring where every section of the band is an evil eye. Each eye is set in blue and white enamel within a polished wavy frame, the motifs repeating continuously around the finger. Th",
    "longDescription": "A men's gold vermeil ring where every section of the band is an evil eye. Each eye is set in blue and white enamel within a polished wavy frame, the motifs repeating continuously around the finger. The evil eye is one of the most widely recognized protective symbols in the world, worn across cultures and generations as a talisman against negative energy. Bold enough to wear alone, refined enough to stack with other rings. The wavy profile gives the band natural movement and visual rhythm without",
    "price": 175,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0647_color_blue_01.jpg?v=1742942696",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0647_color_blue_02.jpg?v=1742942697",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0647_color_blue_03.jpg?v=1742942699"
    ],
    "category": "Rings",
    "categorySlug": "rings",
    "tags": [
      "craftsmanship:Rings",
      "Enamel",
      "gender:male",
      "Gold",
      "monogram"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "blue-eye-ring-gold-vermeil-wenamel-blue-v1",
        "title": "Blue / 8 / Monogram: No",
        "price": 175,
        "available": true
      },
      {
        "id": "blue-eye-ring-gold-vermeil-wenamel-blue-v2",
        "title": "Blue / 8 / Monogram: Yes",
        "price": 195,
        "available": true
      },
      {
        "id": "blue-eye-ring-gold-vermeil-wenamel-blue-v3",
        "title": "Blue / 9 / Monogram: No",
        "price": 175,
        "available": true
      },
      {
        "id": "blue-eye-ring-gold-vermeil-wenamel-blue-v4",
        "title": "Blue / 9 / Monogram: Yes",
        "price": 195,
        "available": true
      },
      {
        "id": "blue-eye-ring-gold-vermeil-wenamel-blue-v5",
        "title": "Blue / 10 / Monogram: No",
        "price": 175,
        "available": true
      },
      {
        "id": "blue-eye-ring-gold-vermeil-wenamel-blue-v6",
        "title": "Blue / 10 / Monogram: Yes",
        "price": 195,
        "available": true
      },
      {
        "id": "blue-eye-ring-gold-vermeil-wenamel-blue-v7",
        "title": "Blue / 11 / Monogram: No",
        "price": 175,
        "available": true
      },
      {
        "id": "blue-eye-ring-gold-vermeil-wenamel-blue-v8",
        "title": "Blue / 11 / Monogram: Yes",
        "price": 195,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "blue-eye-ring-sterling-silver-wenamel-blue",
    "title": "Blue Eye Ring Sterling Silver with Enamel Blue",
    "slug": "blue-eye-ring-sterling-silver-wenamel-blue",
    "description": "A men's sterling silver ring where every section of the band is an evil eye. Each eye is set in blue and white enamel within a polished wavy frame, the motifs repeating continuously around the finger.",
    "longDescription": "A men's sterling silver ring where every section of the band is an evil eye. Each eye is set in blue and white enamel within a polished wavy frame, the motifs repeating continuously around the finger. The evil eye is one of the most widely recognized protective symbols in the world, worn across cultures and generations as a talisman against negative energy. Bold enough to wear alone, refined enough to stack with other rings. The wavy profile gives the band natural movement and visual rhythm with",
    "price": 165,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0639_color_blue_01.jpg?v=1742942698",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0639_color_blue_02.jpg?v=1742942698",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0639_color_blue_03.jpg?v=1742942701"
    ],
    "category": "Rings",
    "categorySlug": "rings",
    "tags": [
      "craftsmanship:Rings",
      "Enamel",
      "gender:male",
      "monogram",
      "monogramlimit-3"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "blue-eye-ring-sterling-silver-wenamel-blue-v1",
        "title": "Blue / 8 / Monogram: No",
        "price": 165,
        "available": true
      },
      {
        "id": "blue-eye-ring-sterling-silver-wenamel-blue-v2",
        "title": "Blue / 8 / Monogram: Yes",
        "price": 185,
        "available": true
      },
      {
        "id": "blue-eye-ring-sterling-silver-wenamel-blue-v3",
        "title": "Blue / 9 / Monogram: No",
        "price": 165,
        "available": true
      },
      {
        "id": "blue-eye-ring-sterling-silver-wenamel-blue-v4",
        "title": "Blue / 9 / Monogram: Yes",
        "price": 185,
        "available": true
      },
      {
        "id": "blue-eye-ring-sterling-silver-wenamel-blue-v5",
        "title": "Blue / 10 / Monogram: No",
        "price": 165,
        "available": true
      },
      {
        "id": "blue-eye-ring-sterling-silver-wenamel-blue-v6",
        "title": "Blue / 10 / Monogram: Yes",
        "price": 185,
        "available": true
      },
      {
        "id": "blue-eye-ring-sterling-silver-wenamel-blue-v7",
        "title": "Blue / 11 / Monogram: No",
        "price": 165,
        "available": true
      },
      {
        "id": "blue-eye-ring-sterling-silver-wenamel-blue-v8",
        "title": "Blue / 11 / Monogram: Yes",
        "price": 185,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "valor-spinels-signet-ring-sterling-silver-polished-silver",
    "title": "Valor Spinels Signet Ring Sterling Silver Polished Silver",
    "slug": "valor-spinels-signet-ring-sterling-silver-polished-silver",
    "description": "A brushed sterling silver men's signet ring with a low-profile rectangular face and a single baguette-cut black spinel set flush at the edge. The matte surface softens the contrast between metal and s",
    "longDescription": "A brushed sterling silver men's signet ring with a low-profile rectangular face and a single baguette-cut black spinel set flush at the edge. The matte surface softens the contrast between metal and stone, giving the black spinel a grounded, integrated quality. Where a polished finish would sharpen the contrast, the brushed texture absorbs it, creating a more tonal overall read. Chamfered corners and a lean band profile keep the architecture clean. Wears alone or layers easily in a mixed-metal o",
    "price": 185,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0607_color_polishedsilver_01.jpg?v=1732668177",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0607_color_polishedsilver_02.jpg?v=1732668180",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0607_color_polishedsilver_03.jpg?v=1732668179"
    ],
    "category": "Rings",
    "categorySlug": "rings",
    "tags": [
      "Brushed",
      "craftsmanship:Signet",
      "gender:male",
      "Silver",
      "Stone"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "valor-spinels-signet-ring-sterling-silver-polished-silver-v1",
        "title": "Polished Silver / 8",
        "price": 185,
        "available": false
      },
      {
        "id": "valor-spinels-signet-ring-sterling-silver-polished-silver-v2",
        "title": "Polished Silver / 9",
        "price": 185,
        "available": false
      },
      {
        "id": "valor-spinels-signet-ring-sterling-silver-polished-silver-v3",
        "title": "Polished Silver / 10",
        "price": 185,
        "available": true
      },
      {
        "id": "valor-spinels-signet-ring-sterling-silver-polished-silver-v4",
        "title": "Polished Silver / 11",
        "price": 185,
        "available": true
      },
      {
        "id": "valor-spinels-signet-ring-sterling-silver-polished-silver-v5",
        "title": "Polished Silver / 12",
        "price": 185,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "totem-topaz-ring-sterling-silver-blue",
    "title": "Totem Topaz Ring Sterling Silver Blue",
    "slug": "totem-topaz-ring-sterling-silver-blue",
    "description": "A flat-topped sterling silver band lined with a row of blue topaz baguettes set edge to edge along the front. The deep blue stones run in a clean channel, set low against the polished silver, a color",
    "longDescription": "A flat-topped sterling silver band lined with a row of blue topaz baguettes set edge to edge along the front. The deep blue stones run in a clean channel, set low against the polished silver, a color long tied to clarity and calm. Each baguette sits flush so the top stays smooth and even. Solid sterling silver gives it weight and a bright finish. Low and clean, it layers easily with plain bands or wears on its own as a band of color. A silver topaz ring with a sharp, modern edge.",
    "price": 175,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0558_color_midnightblue_01.jpg?v=1741971898",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0558_color_midnightblue_02.jpg?v=1741971899",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0558_color_midnightblue_03.jpg?v=1741971900"
    ],
    "category": "Rings",
    "categorySlug": "rings",
    "tags": [
      "craftsmanship:Rings",
      "Discontinued",
      "gender:male",
      "Silver",
      "Stone"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "totem-topaz-ring-sterling-silver-blue-v1",
        "title": "Midnight Blue / 8",
        "price": 175,
        "available": false
      },
      {
        "id": "totem-topaz-ring-sterling-silver-blue-v2",
        "title": "Midnight Blue / 9",
        "price": 175,
        "available": false
      },
      {
        "id": "totem-topaz-ring-sterling-silver-blue-v3",
        "title": "Midnight Blue / 10",
        "price": 175,
        "available": false
      },
      {
        "id": "totem-topaz-ring-sterling-silver-blue-v4",
        "title": "Midnight Blue / 11",
        "price": 175,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "ova-ring-gold-vermeil-polished-gold",
    "title": "Ova Ring Gold Vermeil Polished Gold",
    "slug": "ova-ring-gold-vermeil-polished-gold",
    "description": "A men's gold vermeil ring built from alternating oval and rectangular forms that connect into one continuous polished band. The construction creates subtle depth as light moves across the different su",
    "longDescription": "A men's gold vermeil ring built from alternating oval and rectangular forms that connect into one continuous polished band. The construction creates subtle depth as light moves across the different surfaces, the curved ovals catching differently than the flat rectangular sections between them. Despite the visual complexity of the linked forms, the ring sits comfortably on the finger with a smooth interior and balanced weight. The high-polish finish runs throughout. Wears well on its own or along",
    "price": 135,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0627_color_polishedgold_01.jpg?v=1749058976",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0627_color_polishedgold_02.jpg?v=1749058977",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0627_color_polishedgold_03.jpg?v=1749058978"
    ],
    "category": "Rings",
    "categorySlug": "rings",
    "tags": [
      "craftsmanship:Rings",
      "gender:male",
      "Gold"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "ova-ring-gold-vermeil-polished-gold-v1",
        "title": "Polished Gold / 8",
        "price": 135,
        "available": true
      },
      {
        "id": "ova-ring-gold-vermeil-polished-gold-v2",
        "title": "Polished Gold / 9",
        "price": 135,
        "available": true
      },
      {
        "id": "ova-ring-gold-vermeil-polished-gold-v3",
        "title": "Polished Gold / 10",
        "price": 135,
        "available": true
      },
      {
        "id": "ova-ring-gold-vermeil-polished-gold-v4",
        "title": "Polished Gold / 11",
        "price": 135,
        "available": true
      },
      {
        "id": "ova-ring-gold-vermeil-polished-gold-v5",
        "title": "Polished Gold / 12",
        "price": 135,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "single-blue-eye-ring-gold-vermeil-wenamel-polished-gold",
    "title": "Single Blue Eye Ring Gold Vermeil with Enamel Polished Gold",
    "slug": "single-blue-eye-ring-gold-vermeil-wenamel-polished-gold",
    "description": "A men's gold vermeil ring centered on a single blue and white enamel evil eye. The eye motif sits at the face of the ring, the concentric rings of color precise and clean within a polished gold frame.",
    "longDescription": "A men's gold vermeil ring centered on a single blue and white enamel evil eye. The eye motif sits at the face of the ring, the concentric rings of color precise and clean within a polished gold frame. The evil eye is one of the most widely recognized protective symbols in the world, worn across cultures and generations as a talisman against negative energy. Refined enough to wear alone, easy to stack with other rings. Comfortable weight with a smooth polished finish.",
    "price": 165,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0641_color_polishedgold_01.jpg?v=1742935498",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0641_color_polishedgold_02.jpg?v=1742935497",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0641_color_polishedgold_03.jpg?v=1742935502"
    ],
    "category": "Rings",
    "categorySlug": "rings",
    "tags": [
      "craftsmanship:Rings",
      "Enamel",
      "gender:female",
      "Gold"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "single-blue-eye-ring-gold-vermeil-wenamel-polished-gold-v1",
        "title": "Polished Gold / 5",
        "price": 165,
        "available": true
      },
      {
        "id": "single-blue-eye-ring-gold-vermeil-wenamel-polished-gold-v2",
        "title": "Polished Gold / 6",
        "price": 165,
        "available": true
      },
      {
        "id": "single-blue-eye-ring-gold-vermeil-wenamel-polished-gold-v3",
        "title": "Polished Gold / 7",
        "price": 165,
        "available": true
      },
      {
        "id": "single-blue-eye-ring-gold-vermeil-wenamel-polished-gold-v4",
        "title": "Polished Gold / 8",
        "price": 165,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "mati-eye-ring-sterling-silver-polished-silver",
    "title": "Mati Eye Ring Sterling Silver Polished Silver",
    "slug": "mati-eye-ring-sterling-silver-polished-silver",
    "description": "A men's sterling silver ring where every section of the band is a sculptural evil eye. Each eye motif is formed directly by the band construction itself in polished sterling silver, with no added colo",
    "longDescription": "A men's sterling silver ring where every section of the band is a sculptural evil eye. Each eye motif is formed directly by the band construction itself in polished sterling silver, with no added color or fill. The result is a clean, graphic piece that carries the evil eye, one of the most widely recognized protective symbols in the world, as pure form. The wavy profile gives the band natural movement and visual rhythm without added bulk. Wears well alone or stacked with other rings.",
    "price": 145,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0633_color_polishedsilver_01.jpg?v=1749058979",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0633_color_polishedsilver_02.jpg?v=1773346277",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0633_color_polishedsilver_03.jpg?v=1773346277"
    ],
    "category": "Rings",
    "categorySlug": "rings",
    "tags": [
      "craftsmanship:Rings",
      "gender:male",
      "Silver"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "mati-eye-ring-sterling-silver-polished-silver-v1",
        "title": "Polished Silver / 8",
        "price": 145,
        "available": true
      },
      {
        "id": "mati-eye-ring-sterling-silver-polished-silver-v2",
        "title": "Polished Silver / 9",
        "price": 145,
        "available": true
      },
      {
        "id": "mati-eye-ring-sterling-silver-polished-silver-v3",
        "title": "Polished Silver / 10",
        "price": 145,
        "available": true
      },
      {
        "id": "mati-eye-ring-sterling-silver-polished-silver-v4",
        "title": "Polished Silver / 11",
        "price": 145,
        "available": false
      },
      {
        "id": "mati-eye-ring-sterling-silver-polished-silver-v5",
        "title": "Polished Silver / 12",
        "price": 145,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "spoon-signet-ring-sterling-silver-polished-silver",
    "title": "Spoon Signet Ring Sterling Silver Polished Silver",
    "slug": "spoon-signet-ring-sterling-silver-polished-silver",
    "description": "The Spoon Signet Ring turns a signet into something that moves. A polished sterling silver sphere rests in an open cradle on the face, hinged so it can pivot and swing free on its arm. Part ring, part",
    "longDescription": "The Spoon Signet Ring turns a signet into something that moves. A polished sterling silver sphere rests in an open cradle on the face, hinged so it can pivot and swing free on its arm. Part ring, part small mechanism, it rewards a closer look and invites you to fidget with it. The high-polish silver keeps every curve bright and fluid. Solid sterling silver gives the piece real heft and a sculptural presence on the hand. A conceptual silver signet for anyone who likes their jewelry to do a little",
    "price": 295,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0649_color_polishedsilver_01.jpg?v=1742496298",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0649_color_polishedsilver_02.jpg?v=1742496297",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0649_color_polishedsilver_03.jpg?v=1742496297",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0649_color_polishedsilver_04.jpg?v=1742496298"
    ],
    "category": "Rings",
    "categorySlug": "rings",
    "tags": [
      "Badge:Limited Release",
      "craftsmanship:Signet",
      "gender:male",
      "Silver"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "spoon-signet-ring-sterling-silver-polished-silver-v1",
        "title": "Polished Silver / 9",
        "price": 295,
        "available": true
      },
      {
        "id": "spoon-signet-ring-sterling-silver-polished-silver-v2",
        "title": "Polished Silver / 10",
        "price": 295,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "pina-ring-gold-vermeil",
    "title": "Pina Ring Gold Vermeil",
    "slug": "pina-ring-gold-vermeil",
    "description": "A gold vermeil signet ring with a pineapple motif engraved at the center of a polished oval face. Long associated with welcome and hospitality, the pineapple gives the design quiet character without o",
    "longDescription": "A gold vermeil signet ring with a pineapple motif engraved at the center of a polished oval face. Long associated with welcome and hospitality, the pineapple gives the design quiet character without overstating the reference. The smooth domed surface sits comfortably against the hand, and the polished gold tone holds its shine through regular wear. Substantial enough to wear solo, refined enough to layer with other gold pieces or signet styles. Its compact silhouette and engraved detail work acr",
    "price": 75,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/products/104-0481_color_polishedgold_01.jpg?v=1691203781",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/104-0481_color_polishedgold_02.jpg?v=1691203785",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/104-0481_color_polishedgold_03.jpg?v=1691203778"
    ],
    "category": "Rings",
    "categorySlug": "rings",
    "tags": [
      "craftsmanship:Rings",
      "discontinued",
      "Final",
      "gender:male",
      "Gold"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "pina-ring-gold-vermeil-v1",
        "title": "Polished Gold / 9",
        "price": 75,
        "available": false
      },
      {
        "id": "pina-ring-gold-vermeil-v2",
        "title": "Polished Gold / 10",
        "price": 75,
        "available": false
      },
      {
        "id": "pina-ring-gold-vermeil-v3",
        "title": "Polished Gold / 11",
        "price": 75,
        "available": false
      },
      {
        "id": "pina-ring-gold-vermeil-v4",
        "title": "Polished Gold / 12",
        "price": 75,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "lennox-agate-ring-gold-vermeil-1",
    "title": "Lennox Agate Ring Gold Vermeil 1",
    "slug": "lennox-agate-ring-gold-vermeil-1",
    "description": "A gold vermeil signet ring built around a rectangular red agate stone set horizontally across a flat polished band. The deep red face reads warm against the bright gold surround, drawing rich color in",
    "longDescription": "A gold vermeil signet ring built around a rectangular red agate stone set horizontally across a flat polished band. The deep red face reads warm against the bright gold surround, drawing rich color into the polished design. Sharp band edges and a flat profile keep the silhouette restrained while the agate anchors the center of the ring. Substantial enough to wear solo, refined enough to layer with other gold rings or chains. The warm red stone pairs well across casual and refined settings.",
    "price": 225,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/products/104-0341_color_goldvermeilred_01.jpg?v=1691016044",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/104-0341_color_goldvermeilred_02.jpg?v=1691148349",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/104-0341_color_goldvermeilred_03.jpg?v=1691148350"
    ],
    "category": "Rings",
    "categorySlug": "rings",
    "tags": [
      "craftsmanship:Rings",
      "gender:male",
      "Gold",
      "Stone"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "lennox-agate-ring-gold-vermeil-1-v1",
        "title": "Gold Vermeil/Red / 8",
        "price": 225,
        "available": true
      },
      {
        "id": "lennox-agate-ring-gold-vermeil-1-v2",
        "title": "Gold Vermeil/Red / 9",
        "price": 225,
        "available": true
      },
      {
        "id": "lennox-agate-ring-gold-vermeil-1-v3",
        "title": "Gold Vermeil/Red / 10",
        "price": 225,
        "available": true
      },
      {
        "id": "lennox-agate-ring-gold-vermeil-1-v4",
        "title": "Gold Vermeil/Red / 11",
        "price": 225,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "emer-ring-sterling-silver-wsapphire-blue",
    "title": "Emer Ring Sterling Silver with Sapphire Blue",
    "slug": "emer-ring-sterling-silver-wsapphire-blue",
    "description": "A narrow sterling silver band that wraps open in a bypass design, its two ends passing each other rather than meeting. One end is capped with a small round blue sapphire, a quiet point of color and a",
    "longDescription": "A narrow sterling silver band that wraps open in a bypass design, its two ends passing each other rather than meeting. One end is capped with a small round blue sapphire, a quiet point of color and a stone long tied to wisdom and focus. The smooth, rounded wire keeps the whole ring light and fluid on the finger. Solid sterling silver holds a bright, even polish. Its open, asymmetric form reads modern and minimal, easy to wear on its own or stacked with plainer bands. A refined silver ring with o",
    "price": 195,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0618_color_blue_01.jpg?v=1775769210",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0618_color_blue_02.jpg?v=1775769210",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0618_color_blue_03.jpg?v=1742935499"
    ],
    "category": "Rings",
    "categorySlug": "rings",
    "tags": [
      "craftsmanship:Rings",
      "gender:male",
      "Sapphire",
      "Silver"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "emer-ring-sterling-silver-wsapphire-blue-v1",
        "title": "Blue / 8",
        "price": 195,
        "available": true
      },
      {
        "id": "emer-ring-sterling-silver-wsapphire-blue-v2",
        "title": "Blue / 9",
        "price": 195,
        "available": true
      },
      {
        "id": "emer-ring-sterling-silver-wsapphire-blue-v3",
        "title": "Blue / 10",
        "price": 195,
        "available": true
      },
      {
        "id": "emer-ring-sterling-silver-wsapphire-blue-v4",
        "title": "Blue / 11",
        "price": 195,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "thin-geo-agate-ring-sterling-silver-green",
    "title": "Thin Geo Agate Ring Sterling Silver Green",
    "slug": "thin-geo-agate-ring-sterling-silver-green",
    "description": "A sterling silver ring featuring a single green agate stone in a geometric setting. The natural agate brings its own color variation and banding patterns, set in a clean, angular bezel that highlights",
    "longDescription": "A sterling silver ring featuring a single green agate stone in a geometric setting. The natural agate brings its own color variation and banding patterns, set in a clean, angular bezel that highlights the stone's shape. The slender band keeps the profile minimal while providing comfortable wear. Its low-profile design sits flush on the finger, making it practical for daily use. The stone's natural green tones work as a subtle accent, pairing well with other silver rings or worn solo. The polishe",
    "price": 185,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0569_color_green_01.jpg?v=1762961946",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0569_color_green_02.jpg?v=1762961947",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/104-0569_color_green_03.jpg?v=1762961949"
    ],
    "category": "Rings",
    "categorySlug": "rings",
    "tags": [
      "craftsmanship:Rings",
      "gender:male",
      "Silver"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "thin-geo-agate-ring-sterling-silver-green-v1",
        "title": "Green / 8",
        "price": 185,
        "available": true
      },
      {
        "id": "thin-geo-agate-ring-sterling-silver-green-v2",
        "title": "Green / 9",
        "price": 185,
        "available": true
      },
      {
        "id": "thin-geo-agate-ring-sterling-silver-green-v3",
        "title": "Green / 10",
        "price": 185,
        "available": true
      },
      {
        "id": "thin-geo-agate-ring-sterling-silver-green-v4",
        "title": "Green / 11",
        "price": 185,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nexus-wrap-bracelet-gold-vermeil-polished",
    "title": "Nexus Wrap Bracelet Gold Vermeil Polished",
    "slug": "nexus-wrap-bracelet-gold-vermeil-polished",
    "description": "An understated leather wrap bracelet, the Nexus reads easily on men and women. Genuine Italian leather circles the wrist in one clean line, closed by a small gold vermeil button that slips through a l",
    "longDescription": "An understated leather wrap bracelet, the Nexus reads easily on men and women. Genuine Italian leather circles the wrist in one clean line, closed by a small gold vermeil button that slips through a leather loop. The fastening sits flat and stays out of the way, so the bracelet feels like part of the wrist. Offered in a range of leather tones, from black and navy to deep oxblood, it leans quiet or warm with the color you choose. The leather softens and settles with regular wear. It layers easily",
    "price": 85,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0235_color_black_01.jpg?v=1691084806",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0235_color_Black_02.jpg?v=1782250523",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0235_color_black_03_050b8be3-c244-48c8-815e-b20daf5276e5.jpg?v=1691084628",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0235_color_brown_01.jpg?v=1691018567",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0235_color_Brown_02.jpg?v=1782250517"
    ],
    "category": "Bracelets & Cuffs",
    "categorySlug": "bracelets",
    "tags": [
      "craftsmanship:Generic",
      "gender:female",
      "gender:male"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "nexus-wrap-bracelet-gold-vermeil-polished-v1",
        "title": "Black / S",
        "price": 85,
        "available": false
      },
      {
        "id": "nexus-wrap-bracelet-gold-vermeil-polished-v2",
        "title": "Black / M",
        "price": 85,
        "available": false
      },
      {
        "id": "nexus-wrap-bracelet-gold-vermeil-polished-v3",
        "title": "Black / L",
        "price": 85,
        "available": true
      },
      {
        "id": "nexus-wrap-bracelet-gold-vermeil-polished-v4",
        "title": "Brown / S",
        "price": 85,
        "available": true
      },
      {
        "id": "nexus-wrap-bracelet-gold-vermeil-polished-v5",
        "title": "Brown / M",
        "price": 85,
        "available": true
      },
      {
        "id": "nexus-wrap-bracelet-gold-vermeil-polished-v6",
        "title": "Brown / L",
        "price": 85,
        "available": true
      },
      {
        "id": "nexus-wrap-bracelet-gold-vermeil-polished-v7",
        "title": "Navy Blue / S",
        "price": 85,
        "available": true
      },
      {
        "id": "nexus-wrap-bracelet-gold-vermeil-polished-v8",
        "title": "Navy Blue / M",
        "price": 85,
        "available": true
      },
      {
        "id": "nexus-wrap-bracelet-gold-vermeil-polished-v9",
        "title": "Navy Blue / L",
        "price": 85,
        "available": true
      },
      {
        "id": "nexus-wrap-bracelet-gold-vermeil-polished-v10",
        "title": "Oxblood / S",
        "price": 85,
        "available": true
      },
      {
        "id": "nexus-wrap-bracelet-gold-vermeil-polished-v11",
        "title": "Oxblood / M",
        "price": 85,
        "available": true
      },
      {
        "id": "nexus-wrap-bracelet-gold-vermeil-polished-v12",
        "title": "Oxblood / L",
        "price": 85,
        "available": true
      },
      {
        "id": "nexus-wrap-bracelet-gold-vermeil-polished-v13",
        "title": "Salmon / S",
        "price": 85,
        "available": false
      },
      {
        "id": "nexus-wrap-bracelet-gold-vermeil-polished-v14",
        "title": "Salmon / M",
        "price": 85,
        "available": false
      },
      {
        "id": "nexus-wrap-bracelet-gold-vermeil-polished-v15",
        "title": "Salmon / L",
        "price": 85,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "cruz-leather-bracelet-gold-vermeil-2",
    "title": "Cruz Leather Bracelet Gold Vermeil 2",
    "slug": "cruz-leather-bracelet-gold-vermeil-2",
    "description": "Braided Italian leather creates a bracelet with natural texture and comfortable, flexible wear. The black cowhide leather provides bold, versatile color with a smooth finish and rounded edges that sof",
    "longDescription": "Braided Italian leather creates a bracelet with natural texture and comfortable, flexible wear. The black cowhide leather provides bold, versatile color with a smooth finish and rounded edges that soften with use. A minimalist gold vermeil clasp secures the bracelet while creating striking contrast against the dark leather. Its refined profile makes it versatile for layering with any metal tone, silver or gold, or wearing solo as a foundational piece. The black shade works as a neutral that pair",
    "price": 115,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0447_color_black_01_0d6ccc7d-c513-4e98-ba4f-21f2c1aa1c44.jpg?v=1733963222",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0447_color_black_02_317183cc-6622-4f98-aac0-5a66e1f4a8be.jpg?v=1733963225",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0447_color_lightnavy_01_ef21f272-9114-45bc-a641-9b538cee301b.jpg?v=1733963220",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0447_color_lightnavy_02_d3d6d7d1-4930-447c-a1f4-0c0f09aafa85.jpg?v=1733963223",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0447_color_brown_01_445eb1b9-dedf-481d-9667-bddf9f5464e4.jpg?v=1733963219"
    ],
    "category": "Bracelets & Cuffs",
    "categorySlug": "bracelets",
    "tags": [
      "craftsmanship:LeatherB",
      "gender:male",
      "Gold",
      "Leather",
      "Top100"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "cruz-leather-bracelet-gold-vermeil-2-v1",
        "title": "Black / M",
        "price": 115,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-gold-vermeil-2-v2",
        "title": "Black / L",
        "price": 115,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-gold-vermeil-2-v3",
        "title": "Black / S",
        "price": 115,
        "available": false
      },
      {
        "id": "cruz-leather-bracelet-gold-vermeil-2-v4",
        "title": "Light Navy / M",
        "price": 115,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-gold-vermeil-2-v5",
        "title": "Light Navy / L",
        "price": 115,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-gold-vermeil-2-v6",
        "title": "Light Navy / S",
        "price": 115,
        "available": false
      },
      {
        "id": "cruz-leather-bracelet-gold-vermeil-2-v7",
        "title": "Brown / M",
        "price": 115,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-gold-vermeil-2-v8",
        "title": "Brown / L",
        "price": 115,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-gold-vermeil-2-v9",
        "title": "Brown / S",
        "price": 115,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "cruz-leather-bracelet-gold-vermeil-1",
    "title": "Cruz Leather Bracelet Gold Vermeil 1",
    "slug": "cruz-leather-bracelet-gold-vermeil-1",
    "description": "Braided Italian leather creates a bracelet with natural texture and comfortable, flexible wear. The navy cowhide leather features a smooth finish with rounded edges that soften with use. A minimalist",
    "longDescription": "Braided Italian leather creates a bracelet with natural texture and comfortable, flexible wear. The navy cowhide leather features a smooth finish with rounded edges that soften with use. A minimalist gold vermeil clasp secures the bracelet while adding subtle contrast against the leather. Its refined profile makes it versatile for layering with metal bracelets or watches, or wearing solo for understated style. The leather develops character and patina over time, becoming uniquely yours with wear",
    "price": 115,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0447_color_lightnavy_01_15cb79cf-ba8e-4c93-a80b-269af4399ba4.jpg?v=1733963224",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0447_color_lightnavy_02_d773e3d7-46ae-4f0b-9988-8d6938d9ff65.jpg?v=1733963227",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0447_color_brown_01_d7eb3ccf-e619-41d2-8dd1-eeb2a202bcc2.jpg?v=1733963223",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0447_color_brown_02_9c96ddf5-ffd4-4ddd-b623-939f313b67d7.jpg?v=1733963228",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0447_color_black_01_e5934e8d-b0ff-4b0e-aec4-ea3cbe323b1f.jpg?v=1733963222"
    ],
    "category": "Bracelets & Cuffs",
    "categorySlug": "bracelets",
    "tags": [
      "craftsmanship:LeatherB",
      "gender:male",
      "Gold",
      "Leather",
      "Top100"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "cruz-leather-bracelet-gold-vermeil-1-v1",
        "title": "Light Navy / M",
        "price": 115,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-gold-vermeil-1-v2",
        "title": "Light Navy / L",
        "price": 115,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-gold-vermeil-1-v3",
        "title": "Light Navy / S",
        "price": 115,
        "available": false
      },
      {
        "id": "cruz-leather-bracelet-gold-vermeil-1-v4",
        "title": "Brown / M",
        "price": 115,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-gold-vermeil-1-v5",
        "title": "Brown / L",
        "price": 115,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-gold-vermeil-1-v6",
        "title": "Brown / S",
        "price": 115,
        "available": false
      },
      {
        "id": "cruz-leather-bracelet-gold-vermeil-1-v7",
        "title": "Black / M",
        "price": 115,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-gold-vermeil-1-v8",
        "title": "Black / L",
        "price": 115,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-gold-vermeil-1-v9",
        "title": "Black / S",
        "price": 115,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "orson-loop-leather-bracelet-sterling-silver-2",
    "title": "Orson Loop Leather Bracelet Sterling Silver 2",
    "slug": "orson-loop-leather-bracelet-sterling-silver-2",
    "description": "A smooth Italian leather bracelet with a polished sterling silver hook and loop closure for everyday wear. The Orson Loop pairs two parallel strands of cognac cowhide with a hook on one end that catch",
    "longDescription": "A smooth Italian leather bracelet with a polished sterling silver hook and loop closure for everyday wear. The Orson Loop pairs two parallel strands of cognac cowhide with a hook on one end that catches into a small polished silver loop on the other, giving the design its name. The leather sits smooth and unbraided against the wrist, with a soft sheen and straight stitching down the length of each cord. The warm brown tone and cool silver hardware build a softly balanced palette that reads class",
    "price": 95,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0285_color_vintagecognac_01_e9e59c5e-4470-474b-bec3-bbc0f51ac362.jpg?v=1720539684",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0285_color_vintagecognac_02.jpg?v=1720539684",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0285_color_navyblue_01_122ddeb9-5609-440a-982a-9a35f8ff2437.jpg?v=1720565819",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0285_color_navyblue_02_946c7037-4002-4200-9af3-a29caf287c7a.jpg?v=1720539684",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0285_color_black_01_089f5022-6e75-44ea-a510-e7a409646203.jpg?v=1720539684"
    ],
    "category": "Bracelets & Cuffs",
    "categorySlug": "bracelets",
    "tags": [
      "craftsmanship:LeatherB",
      "gender:male",
      "Leather",
      "Mens essentials",
      "Silver"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "orson-loop-leather-bracelet-sterling-silver-2-v1",
        "title": "Vintage Cognac / S",
        "price": 95,
        "available": true
      },
      {
        "id": "orson-loop-leather-bracelet-sterling-silver-2-v2",
        "title": "Vintage Cognac / M",
        "price": 95,
        "available": true
      },
      {
        "id": "orson-loop-leather-bracelet-sterling-silver-2-v3",
        "title": "Vintage Cognac / L",
        "price": 95,
        "available": true
      },
      {
        "id": "orson-loop-leather-bracelet-sterling-silver-2-v4",
        "title": "Navy Blue / S",
        "price": 95,
        "available": true
      },
      {
        "id": "orson-loop-leather-bracelet-sterling-silver-2-v5",
        "title": "Navy Blue / M",
        "price": 95,
        "available": true
      },
      {
        "id": "orson-loop-leather-bracelet-sterling-silver-2-v6",
        "title": "Navy Blue / L",
        "price": 95,
        "available": true
      },
      {
        "id": "orson-loop-leather-bracelet-sterling-silver-2-v7",
        "title": "Black / S",
        "price": 95,
        "available": false
      },
      {
        "id": "orson-loop-leather-bracelet-sterling-silver-2-v8",
        "title": "Black / M",
        "price": 95,
        "available": true
      },
      {
        "id": "orson-loop-leather-bracelet-sterling-silver-2-v9",
        "title": "Black / L",
        "price": 95,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "cruz-leather-bracelet-sterling-silver-1",
    "title": "Cruz Leather Bracelet Sterling Silver 1",
    "slug": "cruz-leather-bracelet-sterling-silver-1",
    "description": "Braided Italian leather creates a bracelet with natural texture and comfortable, flexible wear. The brown cowhide leather features a smooth finish with rounded edges that soften with use. A minimalist",
    "longDescription": "Braided Italian leather creates a bracelet with natural texture and comfortable, flexible wear. The brown cowhide leather features a smooth finish with rounded edges that soften with use. A minimalist sterling silver clasp secures the bracelet while adding bright contrast against the warm leather. Its refined profile makes it versatile for layering with silver bracelets or watches, or wearing solo for understated style. The leather develops character and patina over time, becoming uniquely yours",
    "price": 105,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0446_color_brown_01_df931d01-03f9-4faa-b378-b601c2349327.jpg?v=1733963347",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0446_color_brown_02_5bb79b4d-b2c3-4fc8-851d-873d63c7bae0.jpg?v=1733963348",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0446_color_black_01_541beacf-228e-4ebb-8387-1d4e927b58d2.jpg?v=1733963343",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0446_color_black_02_102e1cec-2ebb-45b0-baa0-2e878990200b.jpg?v=1733963345",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0446_color_lightnavy_01_e74511c1-bdfc-4230-9199-300c108a7fbd.jpg?v=1733963342"
    ],
    "category": "Bracelets & Cuffs",
    "categorySlug": "bracelets",
    "tags": [
      "craftsmanship:LeatherB",
      "gender:male",
      "Leather",
      "Mens essentials",
      "monogram"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "cruz-leather-bracelet-sterling-silver-1-v1",
        "title": "Brown / M",
        "price": 105,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-sterling-silver-1-v2",
        "title": "Brown / L",
        "price": 105,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-sterling-silver-1-v3",
        "title": "Brown / S",
        "price": 105,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-sterling-silver-1-v4",
        "title": "Black / M",
        "price": 105,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-sterling-silver-1-v5",
        "title": "Black / L",
        "price": 105,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-sterling-silver-1-v6",
        "title": "Black / S",
        "price": 105,
        "available": false
      },
      {
        "id": "cruz-leather-bracelet-sterling-silver-1-v7",
        "title": "Light Navy / M",
        "price": 105,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-sterling-silver-1-v8",
        "title": "Light Navy / L",
        "price": 105,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-sterling-silver-1-v9",
        "title": "Light Navy / S",
        "price": 105,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "cruz-leather-bracelet-sterling-silver-2",
    "title": "Cruz Leather Bracelet Sterling Silver 2",
    "slug": "cruz-leather-bracelet-sterling-silver-2",
    "description": "Braided Italian leather creates a bracelet with natural texture and comfortable, flexible wear. The navy cowhide leather offers a deep blue tone with a smooth finish and rounded edges that soften with",
    "longDescription": "Braided Italian leather creates a bracelet with natural texture and comfortable, flexible wear. The navy cowhide leather offers a deep blue tone with a smooth finish and rounded edges that soften with use. A minimalist sterling silver clasp secures the bracelet while creating cool, refined contrast against the blue leather. Its refined profile makes it versatile for layering with silver pieces or watches, or wearing solo for understated style. The navy and silver pairing works particularly well",
    "price": 105,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0446_color_lightnavy_01_f414545d-709f-4a50-8da8-69d6284fc583.jpg?v=1733963342",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0446_color_lightnavy_02_5607bb2a-5cd9-4d08-93b2-ebd3b38cdd2a.jpg?v=1733963344",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0446_color_brown_01_e9a7819f-8008-4eac-b106-32d6785e111b.jpg?v=1733963340",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0446_color_brown_02_c6bfea46-5254-4c5f-a2f1-1738a14025c7.jpg?v=1733963343",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0446_color_black_01_5fdcd15b-f1de-4b45-a30e-28b187f8daa5.jpg?v=1733963339"
    ],
    "category": "Bracelets & Cuffs",
    "categorySlug": "bracelets",
    "tags": [
      "craftsmanship:LeatherB",
      "gender:male",
      "Leather",
      "Mens essentials",
      "monogram"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "cruz-leather-bracelet-sterling-silver-2-v1",
        "title": "Light Navy / M",
        "price": 105,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-sterling-silver-2-v2",
        "title": "Light Navy / L",
        "price": 105,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-sterling-silver-2-v3",
        "title": "Light Navy / S",
        "price": 105,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-sterling-silver-2-v4",
        "title": "Brown / M",
        "price": 105,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-sterling-silver-2-v5",
        "title": "Brown / L",
        "price": 105,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-sterling-silver-2-v6",
        "title": "Brown / S",
        "price": 105,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-sterling-silver-2-v7",
        "title": "Black / M",
        "price": 105,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-sterling-silver-2-v8",
        "title": "Black / L",
        "price": 105,
        "available": true
      },
      {
        "id": "cruz-leather-bracelet-sterling-silver-2-v9",
        "title": "Black / S",
        "price": 105,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nexus-rope-bracelet-sterling-silver-5",
    "title": "Nexus Rope Bracelet Sterling Silver 5",
    "slug": "nexus-rope-bracelet-sterling-silver-5",
    "description": "The Nexus Rope Bracelet in Navy/Steel pairs two-tone nylon and steel rope with a polished sterling silver button loop closure. The navy and silver combination reads clean and versatile, easy to layer",
    "longDescription": "The Nexus Rope Bracelet in Navy/Steel pairs two-tone nylon and steel rope with a polished sterling silver button loop closure. The navy and silver combination reads clean and versatile, easy to layer with other metals or wear on its own.",
    "price": 85,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0215_color_navysteel_01_2_93432bc0-df10-493d-8a35-6b9df54e1d6a.jpg?v=1691085162",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0215_color_navysteel_02_e0a43c2f-8776-416f-81ec-4995fb72bf8b.jpg?v=1691085335",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0215_color_blacksteel_01_1_01ac24f8-d321-4e01-b344-f28e09a31727.jpg?v=1691085341",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0215_color_blacksteel_02_1_cd21a15b-4476-4f53-b784-07d15d4e0876.jpg?v=1691085347",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0215_color_slatesteel_01_1.jpg?v=1691085329"
    ],
    "category": "Bracelets & Cuffs",
    "categorySlug": "bracelets",
    "tags": [
      "craftsmanship:RopeB",
      "gender:male",
      "Top100"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "nexus-rope-bracelet-sterling-silver-5-v1",
        "title": "Navy/Steel / S",
        "price": 85,
        "available": true
      },
      {
        "id": "nexus-rope-bracelet-sterling-silver-5-v2",
        "title": "Navy/Steel / M",
        "price": 85,
        "available": true
      },
      {
        "id": "nexus-rope-bracelet-sterling-silver-5-v3",
        "title": "Navy/Steel / L",
        "price": 85,
        "available": true
      },
      {
        "id": "nexus-rope-bracelet-sterling-silver-5-v4",
        "title": "Black/Steel / S",
        "price": 85,
        "available": false
      },
      {
        "id": "nexus-rope-bracelet-sterling-silver-5-v5",
        "title": "Black/Steel / M",
        "price": 85,
        "available": true
      },
      {
        "id": "nexus-rope-bracelet-sterling-silver-5-v6",
        "title": "Black/Steel / L",
        "price": 85,
        "available": true
      },
      {
        "id": "nexus-rope-bracelet-sterling-silver-5-v7",
        "title": "Slate/Steel / S",
        "price": 85,
        "available": false
      },
      {
        "id": "nexus-rope-bracelet-sterling-silver-5-v8",
        "title": "Slate/Steel / M",
        "price": 85,
        "available": false
      },
      {
        "id": "nexus-rope-bracelet-sterling-silver-5-v9",
        "title": "Slate/Steel / L",
        "price": 85,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "ares-bracelet-sterling-silver",
    "title": "Ares Bracelet Sterling Silver",
    "slug": "ares-bracelet-sterling-silver",
    "description": "Inspired by maritime adventures, the Ares Bracelet features a reinforced fly-fishing line that's connected by a hardware-inspired lobster clasp closure. Easy, lightweight and a nuanced take on a tradi",
    "longDescription": "Inspired by maritime adventures, the Ares Bracelet features a reinforced fly-fishing line that's connected by a hardware-inspired lobster clasp closure. Easy, lightweight and a nuanced take on a traditional bracelet, the Ares is that unexpected piece that not only pulls an outfit together, but also incites conversation and intrigue.",
    "price": 55,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0392_color_teal_01.jpg?v=1696006705",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0392_color_teal_02.jpg?v=1696006717",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0392_color_darkblue_01.jpg?v=1696006712",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0392_color_darkblue_02.jpg?v=1696006708",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0392_color_black_01.jpg?v=1696006721"
    ],
    "category": "Bracelets & Cuffs",
    "categorySlug": "bracelets",
    "tags": [
      "craftsmanship:Generic",
      "discontinued",
      "Silver"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "ares-bracelet-sterling-silver-v1",
        "title": "Teal / M",
        "price": 55,
        "available": false
      },
      {
        "id": "ares-bracelet-sterling-silver-v2",
        "title": "Teal / L",
        "price": 55,
        "available": false
      },
      {
        "id": "ares-bracelet-sterling-silver-v3",
        "title": "Teal / S",
        "price": 55,
        "available": false
      },
      {
        "id": "ares-bracelet-sterling-silver-v4",
        "title": "Dark Blue / M",
        "price": 55,
        "available": false
      },
      {
        "id": "ares-bracelet-sterling-silver-v5",
        "title": "Dark Blue / L",
        "price": 55,
        "available": false
      },
      {
        "id": "ares-bracelet-sterling-silver-v6",
        "title": "Dark Blue / S",
        "price": 55,
        "available": false
      },
      {
        "id": "ares-bracelet-sterling-silver-v7",
        "title": "Black / M",
        "price": 55,
        "available": false
      },
      {
        "id": "ares-bracelet-sterling-silver-v8",
        "title": "Black / L",
        "price": 55,
        "available": false
      },
      {
        "id": "ares-bracelet-sterling-silver-v9",
        "title": "Black / S",
        "price": 55,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "orson-pull-bungee-rope-bracelet-gold-vermeil-4",
    "title": "Orson Pull Bungee Rope Bracelet Gold Vermeil 4",
    "slug": "orson-pull-bungee-rope-bracelet-gold-vermeil-4",
    "description": "The Orson Pull Bungee Rope Bracelet in Cream/Black pairs a soft cream stretch bungee cord with small black flecks running throughout and finishes it with a polished gold vermeil slider bead and matchi",
    "longDescription": "The Orson Pull Bungee Rope Bracelet in Cream/Black pairs a soft cream stretch bungee cord with small black flecks running throughout and finishes it with a polished gold vermeil slider bead and matching end caps. The elastic cord pulls easily over the hand and snaps back into place on the wrist, no clasp required, and the design is one size fits all. The cream and black palette stays neutral while the warm gold hardware adds just enough lift to keep the piece from disappearing. Wears well solo f",
    "price": 85,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0336_color_creamblack_01_c73ff078-95f2-462b-8879-7d2d913a6e19.jpg?v=1691150864",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0336_color_creamblack_02_db14c825-0978-4b86-9640-d734e3038b45.jpg?v=1691031868",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0336_color_blackbrown_01.jpg?v=1690997681",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0336_color_blackbrown_02.jpg?v=1691033674",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0336_color_cobaltblue_01_e3f19d66-c643-4ec8-b1f7-f86251149e7d.jpg?v=1691230047"
    ],
    "category": "Bracelets & Cuffs",
    "categorySlug": "bracelets",
    "tags": [
      "craftsmanship:RopeB",
      "gender:male",
      "Rope",
      "Silver",
      "Top100"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "orson-pull-bungee-rope-bracelet-gold-vermeil-4-v1",
        "title": "Cream/Black / O/S",
        "price": 85,
        "available": false
      },
      {
        "id": "orson-pull-bungee-rope-bracelet-gold-vermeil-4-v2",
        "title": "Black/Brown / O/S",
        "price": 85,
        "available": false
      },
      {
        "id": "orson-pull-bungee-rope-bracelet-gold-vermeil-4-v3",
        "title": "Cobalt Blue / O/S",
        "price": 85,
        "available": false
      },
      {
        "id": "orson-pull-bungee-rope-bracelet-gold-vermeil-4-v4",
        "title": "Black / O/S",
        "price": 85,
        "available": true
      },
      {
        "id": "orson-pull-bungee-rope-bracelet-gold-vermeil-4-v5",
        "title": "Navy/Brown / O/S",
        "price": 85,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "orson-pull-bungee-rope-bracelet-sterling-silver-5",
    "title": "Orson Pull Bungee Rope Bracelet Sterling Silver 5",
    "slug": "orson-pull-bungee-rope-bracelet-sterling-silver-5",
    "description": "The Orson Pull Bungee Rope Bracelet in Navy/Brown pairs a stretch bungee cord in deep navy flecked with brown and white with a polished sterling silver slider bead and matching end caps. The elastic c",
    "longDescription": "The Orson Pull Bungee Rope Bracelet in Navy/Brown pairs a stretch bungee cord in deep navy flecked with brown and white with a polished sterling silver slider bead and matching end caps. The elastic cord pulls easily over the hand and snaps back into place on the wrist, no clasp required, and the design is one size fits all. The cool silver hardware reads crisp against the deep navy, while the brown flecks add a subtle nautical depth that grounds the palette. Wears well solo or stacked with silv",
    "price": 75,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0282_color_navybrown_01_7169d083-6ea7-4921-9807-e69bf2059cb3.jpg?v=1691229700",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0282_color_navybrown_02_7eefde79-0196-4b84-8086-8cfa2d6a91fd.jpg?v=1691014776",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0282_color_graybrown_01_2c95ea6e-06a7-4adb-baa2-b9f01db2922a.jpg?v=1691229691",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0282_color_graybrown_02_37ad79aa-2c11-41ac-8338-5695f5c1f58e.jpg?v=1691014772",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0282_color_black_01_d2c01758-7e8f-496b-b7af-845d416f1870.jpg?v=1691229687"
    ],
    "category": "Bracelets & Cuffs",
    "categorySlug": "bracelets",
    "tags": [
      "craftsmanship:RopeB",
      "gender:male",
      "Rope",
      "Silver",
      "Top100"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "orson-pull-bungee-rope-bracelet-sterling-silver-5-v1",
        "title": "Navy/Brown / O/S",
        "price": 75,
        "available": true
      },
      {
        "id": "orson-pull-bungee-rope-bracelet-sterling-silver-5-v2",
        "title": "Gray/Brown / O/S",
        "price": 75,
        "available": true
      },
      {
        "id": "orson-pull-bungee-rope-bracelet-sterling-silver-5-v3",
        "title": "Black / O/S",
        "price": 75,
        "available": true
      },
      {
        "id": "orson-pull-bungee-rope-bracelet-sterling-silver-5-v4",
        "title": "Cobalt Blue / O/S",
        "price": 75,
        "available": true
      },
      {
        "id": "orson-pull-bungee-rope-bracelet-sterling-silver-5-v5",
        "title": "Off White / O/S",
        "price": 75,
        "available": true
      },
      {
        "id": "orson-pull-bungee-rope-bracelet-sterling-silver-5-v6",
        "title": "Black/Brown / O/S",
        "price": 75,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "orson-pull-bungee-rope-bracelet-sterling-silver-2",
    "title": "Orson Pull Bungee Rope Bracelet Sterling Silver 2",
    "slug": "orson-pull-bungee-rope-bracelet-sterling-silver-2",
    "description": "The Orson Pull Bungee Rope Bracelet in Cobalt Blue pairs a bright cobalt stretch bungee cord flecked with red and white with a polished sterling silver slider bead and matching end caps. The elastic c",
    "longDescription": "The Orson Pull Bungee Rope Bracelet in Cobalt Blue pairs a bright cobalt stretch bungee cord flecked with red and white with a polished sterling silver slider bead and matching end caps. The elastic cord pulls easily over the hand and snaps back into place on the wrist, no clasp required, and the design is one size fits all. The cool silver hardware sharpens the vivid cobalt rather than softening it, with the small red flecks adding a confident pop against the blue. Wears well solo as a quiet st",
    "price": 75,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0282_color_cobaltblue_01_3177de60-2264-42b8-92a4-f78d52307ea8.jpg?v=1691229871",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0282_color_cobaltblue_02_ad136a99-be9d-40ec-aa9a-ecf03e7a6088.jpg?v=1691014604",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0282_color_offwhite_01_d9e5dd35-d69d-4b9f-ad3e-3b3da04796a5.jpg?v=1691229874",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0282_color_offwhite_02_1_10d0e926-46d2-4e38-bebe-1ea711eb1ad9.jpg?v=1691014425",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0282_color_blackbrown_01_8301e034-b4b6-4378-9200-94009e002c8a.jpg?v=1691229867"
    ],
    "category": "Bracelets & Cuffs",
    "categorySlug": "bracelets",
    "tags": [
      "craftsmanship:RopeB",
      "gender:male",
      "Rope",
      "Silver",
      "Top100"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "orson-pull-bungee-rope-bracelet-sterling-silver-2-v1",
        "title": "Cobalt Blue / O/S",
        "price": 75,
        "available": true
      },
      {
        "id": "orson-pull-bungee-rope-bracelet-sterling-silver-2-v2",
        "title": "Off White / O/S",
        "price": 75,
        "available": true
      },
      {
        "id": "orson-pull-bungee-rope-bracelet-sterling-silver-2-v3",
        "title": "Black/Brown / O/S",
        "price": 75,
        "available": true
      },
      {
        "id": "orson-pull-bungee-rope-bracelet-sterling-silver-2-v4",
        "title": "Black / O/S",
        "price": 75,
        "available": true
      },
      {
        "id": "orson-pull-bungee-rope-bracelet-sterling-silver-2-v5",
        "title": "Gray/Brown / O/S",
        "price": 75,
        "available": true
      },
      {
        "id": "orson-pull-bungee-rope-bracelet-sterling-silver-2-v6",
        "title": "Navy/Brown / O/S",
        "price": 75,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nexus-leather-bracelet-sterling-silver-2",
    "title": "Nexus Leather Bracelet Sterling Silver 2",
    "slug": "nexus-leather-bracelet-sterling-silver-2",
    "description": "A braided Italian leather bracelet with a polished sterling silver button loop closure for everyday wear. The Nexus pairs a thin round braid of navy cowhide with a small silver button in the center th",
    "longDescription": "A braided Italian leather bracelet with a polished sterling silver button loop closure for everyday wear. The Nexus pairs a thin round braid of navy cowhide with a small silver button in the center that secures the loop closure. Two polished silver barrel ends anchor the leather on either side of the button, keeping the hardware minimal and integrated rather than ornamental. The deep navy braid sits cleanly against the cool silver hardware, building a quietly composed palette with maritime under",
    "price": 95,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0226_color_lightnavy_01_1.jpg?v=1691092727",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0226_color_lightnavy_02_1_8b26bded-0dff-4a5b-b5e5-d3b68ae61745.jpg?v=1691092717",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0226_color_solidblack_01_48b2b5bd-3911-4a3a-bc9f-9d559c05e3b4.jpg?v=1691092894",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/101-0226_color_solidblack_03_2a103df8-7116-4c26-8109-83f33eff5a14.jpg?v=1691021268"
    ],
    "category": "Bracelets & Cuffs",
    "categorySlug": "bracelets",
    "tags": [
      "craftsmanship:LeatherB",
      "gender:male",
      "Silver"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "nexus-leather-bracelet-sterling-silver-2-v1",
        "title": "Light Navy / S",
        "price": 95,
        "available": false
      },
      {
        "id": "nexus-leather-bracelet-sterling-silver-2-v2",
        "title": "Light Navy / M",
        "price": 95,
        "available": false
      },
      {
        "id": "nexus-leather-bracelet-sterling-silver-2-v3",
        "title": "Light Navy / L",
        "price": 95,
        "available": false
      },
      {
        "id": "nexus-leather-bracelet-sterling-silver-2-v4",
        "title": "Solid Black / S",
        "price": 95,
        "available": false
      },
      {
        "id": "nexus-leather-bracelet-sterling-silver-2-v5",
        "title": "Solid Black / M",
        "price": 95,
        "available": true
      },
      {
        "id": "nexus-leather-bracelet-sterling-silver-2-v6",
        "title": "Solid Black / L",
        "price": 95,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "screw-cuff-rose-plated-w",
    "title": "Screw Cuff Rose Plated with",
    "slug": "screw-cuff-rose-plated-w",
    "description": "The original Miansai screw cuff, the design that launched the brand in 2008, here in rose-tone stainless steel. A threaded bar sits at the top of the wrist and screws closed, holding the rounded band",
    "longDescription": "The original Miansai screw cuff, the design that launched the brand in 2008, here in rose-tone stainless steel. A threaded bar sits at the top of the wrist and screws closed, holding the rounded band in place with nothing to catch or clasp. The rose tone is a soft, warm finish that reads quiet rather than flashy. It wears easily on its own and layers just as well with chains or leather, keeping its shine through regular wear. Available with an engraved monogram.",
    "price": 250,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/products/102-0004_color_polishedrose_01_ac3c3537-a1ba-43ee-94ab-35db2ff73f49.jpg?v=1691077774",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/102-0004_color_polishedrose_02_dfe70002-a082-484e-aee2-a999af5e50df.jpg?v=1691077248",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/102-0004_color_polishedrose_04.jpg?v=1691016754",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/102-0004_color_polishedrose_05_95644798-2139-46e6-88a6-dcf0a5ac512e.jpg?v=1691016750"
    ],
    "category": "Bracelets & Cuffs",
    "categorySlug": "bracelets",
    "tags": [
      "craftsmanship:Generic",
      "discontinued",
      "Exchange",
      "gender:female",
      "monogram"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "screw-cuff-rose-plated-w-v1",
        "title": "Polished Rose / S / Monogram: No",
        "price": 250,
        "available": true
      },
      {
        "id": "screw-cuff-rose-plated-w-v2",
        "title": "Polished Rose / S / Monogram: Yes",
        "price": 270,
        "available": true
      },
      {
        "id": "screw-cuff-rose-plated-w-v3",
        "title": "Polished Rose / L / Monogram: No",
        "price": 250,
        "available": true
      },
      {
        "id": "screw-cuff-rose-plated-w-v4",
        "title": "Polished Rose / L / Monogram: Yes",
        "price": 270,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "quad-quartz-huggie-earrings-sterling-silver-f",
    "title": "Quad Quartz Huggie Earrings Sterling Silver F",
    "slug": "quad-quartz-huggie-earrings-sterling-silver-f",
    "description": "Add an edge to your look with the Quad Quartz Huggie Earrings. Taking inspiration from angular architecture, these earrings offer bold angles while softening the look with four gleaming green quartz s",
    "longDescription": "Add an edge to your look with the Quad Quartz Huggie Earrings. Taking inspiration from angular architecture, these earrings offer bold angles while softening the look with four gleaming green quartz stones along the face of the huggie. An effortlessly modern way to enhance your look.",
    "price": 130,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/products/105-0338_color_green_01.jpg?v=1691058160",
      "https://cdn.shopify.com/s/files/1/1994/2941/products/105-0338_color_green_03.jpg?v=1691057620"
    ],
    "category": "Earrings & Studs",
    "categorySlug": "earrings",
    "tags": [
      "craftsmanship:Generic",
      "discontinued",
      "Final",
      "gender:female",
      "Sale"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "quad-quartz-huggie-earrings-sterling-silver-f-v1",
        "title": "Green / Pair",
        "price": 130,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "tack-enamel-stud-sterling-silver-red",
    "title": "Tack Enamel Stud Sterling Silver Red",
    "slug": "tack-enamel-stud-sterling-silver-red",
    "description": "A sterling silver stud earring modeled after a thumbtack, with the domed head and flat disc coated in red enamel. The form reads as a clean, rounded hemisphere at the lobe, its matte red surface sitti",
    "longDescription": "A sterling silver stud earring modeled after a thumbtack, with the domed head and flat disc coated in red enamel. The form reads as a clean, rounded hemisphere at the lobe, its matte red surface sitting in contrast to the silver post. Saturated in color and immediate in impact, this version of the Tack translates the utilitarian reference into something with real visual punch. Small in scale but strong in presence, the red registers as a deliberate choice from across the room. Sold as a single e",
    "price": 95,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/105-0631_color_red_01.jpg?v=1738348738",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/105-0631_color_red_02.jpg?v=1738348739"
    ],
    "category": "Earrings & Studs",
    "categorySlug": "earrings",
    "tags": [
      "craftsmanship:Earrings",
      "Enamel",
      "gender:male",
      "Silver"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "tack-enamel-stud-sterling-silver-red-v1",
        "title": "Red / Single",
        "price": 95,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "bolt-stud-earring-sterling-silver",
    "title": "Bolt Stud Earring Sterling Silver",
    "slug": "bolt-stud-earring-sterling-silver",
    "description": "A sterling silver stud earring in the shape of a lightning bolt. The flat, polished silhouette is graphic and immediate, with clean angular lines that read clearly even at the small scale of a lobe st",
    "longDescription": "A sterling silver stud earring in the shape of a lightning bolt. The flat, polished silhouette is graphic and immediate, with clean angular lines that read clearly even at the small scale of a lobe stud. No texture, no dimension, just the shape in bright silver. Small enough to wear without drawing much attention, distinct enough that it registers as intentional. Pairs well with other silver pieces or wears alone as a considered daily choice. Sold as a single earring. Post-back closure.",
    "price": 50,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/products/105-0307_color_polishedsilver_01.jpg?v=1691205949",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/105-0307_color_polishedsilver_02_1bf7e54a-1ea5-4695-8bc1-6ad2d0a4a4a4.jpg?v=1701213383"
    ],
    "category": "Earrings & Studs",
    "categorySlug": "earrings",
    "tags": [
      "craftsmanship:Earrings",
      "discontinued",
      "gender:male",
      "Silver"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "bolt-stud-earring-sterling-silver-v1",
        "title": "Polished Silver / Single",
        "price": 50,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nia-hoops-gold-vermeil-wpearls-polished-gold",
    "title": "Nia Hoops Gold Vermeil Wpearls Polished Gold",
    "slug": "nia-hoops-gold-vermeil-wpearls-polished-gold",
    "description": "A gold vermeil hoop earring with two concentric rounded arcs and a freshwater pearl resting in the space where the arcs meet at the base. The design places an organic element inside a clean geometric",
    "longDescription": "A gold vermeil hoop earring with two concentric rounded arcs and a freshwater pearl resting in the space where the arcs meet at the base. The design places an organic element inside a clean geometric frame, the pearl's natural surface sitting directly against the polished gold. The contrast between the two materials is the defining detail: structured gold, soft pearl, working together rather than separately. A hexagonal post cap anchors the piece at the top. Pairs well with fine chains and studs",
    "price": 170,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/105-0649_color_polishedgold_01.jpg?v=1730594100",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/105-0649_color_polishedgold_03.jpg?v=1730594096",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/105-0649_color_polishedgold_02.jpg?v=1730594098"
    ],
    "category": "Earrings & Studs",
    "categorySlug": "earrings",
    "tags": [
      "craftsmanship:Earrings",
      "gender:female",
      "Gold",
      "Pearls"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "nia-hoops-gold-vermeil-wpearls-polished-gold-v1",
        "title": "Polished Gold / Pair",
        "price": 170,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "nia-earrings-gold-plated-polished-gold",
    "title": "Nia Earrings Gold Plated Polished Gold",
    "slug": "nia-earrings-gold-plated-polished-gold",
    "description": "A gold plated rectangular earring with architectural ridged texture and a sculptural profile. Horizontal parallel grooves run the full length of the frame, creating a ribbed surface that shifts the wa",
    "longDescription": "A gold plated rectangular earring with architectural ridged texture and a sculptural profile. Horizontal parallel grooves run the full length of the frame, creating a ribbed surface that shifts the way light moves across the metal. The structured silhouette is substantial without being heavy, sitting close to the face with comfortable all-day wear. Pairs naturally alongside delicate studs for a curated ear stack, or stands alone as a quiet statement. The polished gold finish and precise geometri",
    "price": 125,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/105-0656_color_polishedgold_01.jpg?v=1761148256",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/105-0656_color_polishedgold_02.jpg?v=1761148255"
    ],
    "category": "Earrings & Studs",
    "categorySlug": "earrings",
    "tags": [
      "craftsmanship:Earrings",
      "gender:male",
      "Gold"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "nia-earrings-gold-plated-polished-gold-v1",
        "title": "Polished Gold / Pair",
        "price": 125,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "4mm-huggie-earrings-pair-sterling-silver-polished-silver",
    "title": "4mm Huggie Earrings Pair Sterling Silver Polished Silver",
    "slug": "4mm-huggie-earrings-pair-sterling-silver-polished-silver",
    "description": "A pair of sterling silver huggie hoops with a wide, flat profile for everyday wear. The broader band gives these hoops a fuller, more substantial feel than a classic huggie while sitting close to the",
    "longDescription": "A pair of sterling silver huggie hoops with a wide, flat profile for everyday wear. The broader band gives these hoops a fuller, more substantial feel than a classic huggie while sitting close to the lobe. Polished silver keeps the look bright and easy to pair with anything. Each hoop closes with a secure hinged snap that stays put all day. The compact shape makes them simple to stack in a second piercing or wear on their own. Solid sterling silver holds up well to regular, everyday wear.",
    "price": 170,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/105-0676_color_polishedsilver_01.jpg?v=1780025750",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/105-0676_color_polishedsilver_02.jpg?v=1780025758"
    ],
    "category": "Earrings & Studs",
    "categorySlug": "earrings",
    "tags": [
      "craftsmanship:Earrings",
      "gender:female",
      "Silver"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "4mm-huggie-earrings-pair-sterling-silver-polished-silver-v1",
        "title": "Polished Silver / Pair",
        "price": 170,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "4mm-huggie-earrings-pair-gold-vermeil-polished-gold",
    "title": "4mm Huggie Earrings Pair Gold Vermeil Polished Gold",
    "slug": "4mm-huggie-earrings-pair-gold-vermeil-polished-gold",
    "description": "A pair of gold vermeil huggie hoops with a wide, flat profile for everyday wear. The band is broader than a classic huggie, giving these hoops a fuller, more substantial look while staying close to th",
    "longDescription": "A pair of gold vermeil huggie hoops with a wide, flat profile for everyday wear. The band is broader than a classic huggie, giving these hoops a fuller, more substantial look while staying close to the lobe. A smooth polished surface keeps them clean and versatile. Each hoop snaps shut with a secure hinged closure that holds through daily wear. Their compact size makes them easy to stack in a second piercing or wear as a simple gold pair. The gold finish holds its shine through regular wear.",
    "price": 190,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/105-0675_color_polishedgold_01.jpg?v=1780025764",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/105-0675_color_polishedgold_02.jpg?v=1780025774"
    ],
    "category": "Earrings & Studs",
    "categorySlug": "earrings",
    "tags": [
      "craftsmanship:Earrings",
      "gender:female",
      "Gold"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "4mm-huggie-earrings-pair-gold-vermeil-polished-gold-v1",
        "title": "Polished Gold / Pair",
        "price": 190,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "croissant-earrings-gold-plated-polished-gold",
    "title": "Croissant Earrings Gold Plated Polished Gold",
    "slug": "croissant-earrings-gold-plated-polished-gold",
    "description": "A gold plated earring with a sculptural twisted silhouette, shaped from layered curves that stack and spiral into a dimensional form. The smooth, polished surface catches light across each rounded lay",
    "longDescription": "A gold plated earring with a sculptural twisted silhouette, shaped from layered curves that stack and spiral into a dimensional form. The smooth, polished surface catches light across each rounded layer, giving the piece substantial visual weight without feeling heavy at the ear. Each curve folds into the next with a fluid, organic quality that makes the design look different from every angle. The Croissant is bold enough to anchor any look on its own and considered enough to pair naturally with",
    "price": 155,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/105-0660_color_polishedgold_01.jpg?v=1759333259",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/105-0660_color_polishedgold_02.jpg?v=1759333262"
    ],
    "category": "Earrings & Studs",
    "categorySlug": "earrings",
    "tags": [
      "craftsmanship:Earrings",
      "gender:female",
      "Gold"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "croissant-earrings-gold-plated-polished-gold-v1",
        "title": "Polished Gold / Pair",
        "price": 155,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "aeri-huggie-earrings-sterling-silver-polished-silver",
    "title": "Aeri Huggie Earrings Sterling Silver Polished Silver",
    "slug": "aeri-huggie-earrings-sterling-silver-polished-silver",
    "description": "A pair of polished sterling silver huggie hoops that sit close to the lobe. The narrow round profile keeps them light and easy to wear all day. A smooth, continuous curve gives a soft polished shine,",
    "longDescription": "A pair of polished sterling silver huggie hoops that sit close to the lobe. The narrow round profile keeps them light and easy to wear all day. A smooth, continuous curve gives a soft polished shine, with no sharp edges against the skin. Each one closes with a secure hinged clasp that stays put through daily wear. Small enough to layer across multiple piercings, refined enough to wear on their own. Sold as a pair, an easy everyday set in mirror-polished silver.",
    "price": 140,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/105-0674_color_polishedsilver_01.jpg?v=1781732073",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/105-0674_color_polishedsilver_02.jpg?v=1781732080"
    ],
    "category": "Earrings & Studs",
    "categorySlug": "earrings",
    "tags": [
      "craftsmanship:Earrings",
      "gender:female",
      "Silver"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "aeri-huggie-earrings-sterling-silver-polished-silver-v1",
        "title": "Polished Silver / Pair",
        "price": 140,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "aeri-huggie-earrings-pair-gold-vermeil-polished-gold",
    "title": "Aeri Huggie Earrings Pair Gold Vermeil Polished Gold",
    "slug": "aeri-huggie-earrings-pair-gold-vermeil-polished-gold",
    "description": "A pair of gold vermeil huggie hoops with a smooth, rounded profile for everyday wear. The hoops sit close to the lobe, small enough to wear on their own or alongside other studs and hoops. A polished",
    "longDescription": "A pair of gold vermeil huggie hoops with a smooth, rounded profile for everyday wear. The hoops sit close to the lobe, small enough to wear on their own or alongside other studs and hoops. A polished gold surface keeps the look clean and uncomplicated. Each one closes with a secure hinged clasp that stays put through the day. The compact size makes them easy to layer across multiple piercings or wear as a simple everyday pair. The gold finish holds its shine through regular wear.",
    "price": 160,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/105-0673_color_polishedgold_01.jpg?v=1780025738",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/105-0673_color_polishedgold_02.jpg?v=1780025745"
    ],
    "category": "Earrings & Studs",
    "categorySlug": "earrings",
    "tags": [
      "craftsmanship:Earrings",
      "gender:female",
      "Gold"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "aeri-huggie-earrings-pair-gold-vermeil-polished-gold-v1",
        "title": "Polished Gold / Pair",
        "price": 160,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "30-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "ames-leather-bracelet-sterling-silver-brown",
    "title": "Ames Leather Bracelet Sterling Silver Brown",
    "slug": "ames-leather-bracelet-sterling-silver-brown",
    "description": "A brown leather bracelet with a round braided cord and a polished sterling silver hook clasp. The braid runs evenly along its length, giving the cord a warm, textured surface and a flexible feel that",
    "longDescription": "A brown leather bracelet with a round braided cord and a polished sterling silver hook clasp. The braid runs evenly along its length, giving the cord a warm, textured surface and a flexible feel that breaks in fast. It sits close to the wrist, smooth where the silver end caps meet the leather. The hook clasp opens and closes with a clean, secure catch. On its own or layered with chain and beads, the brown warms the look of polished silver and wears easily day to day.",
    "price": 95,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0793_color_brown_01.jpg?v=1783647255",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0793_color_brown_02.jpg?v=1783647267",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0793_color_brown_03.jpg?v=1783647276"
    ],
    "category": "Bracelets & Cuffs",
    "categorySlug": "bracelets",
    "tags": [
      "craftsmanship:LeatherB",
      "gender:male",
      "Silver"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "ames-leather-bracelet-sterling-silver-brown-v1",
        "title": "Brown / M",
        "price": 95,
        "available": true
      },
      {
        "id": "ames-leather-bracelet-sterling-silver-brown-v2",
        "title": "Brown / L",
        "price": 95,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "screw-cuff-rope-bracelet-gold-tone-polished-navy-os-navy-blue",
    "title": "Screw Cuff Rope Bracelet Gold Tone Polished Navy OS Navy Blue",
    "slug": "screw-cuff-rope-bracelet-gold-tone-polished-navy-os-navy-blue",
    "description": "A braided nylon rope bracelet in deep navy, finished with warm gold-tone hardware. A sliding knot adjusts the fit, tightening or loosening so it sits close at the wrist. The gold-tone metal warms the",
    "longDescription": "A braided nylon rope bracelet in deep navy, finished with warm gold-tone hardware. A sliding knot adjusts the fit, tightening or loosening so it sits close at the wrist. The gold-tone metal warms the cool navy for a richer, more dressed-up read than the silver-tone version. The tightly woven cord stays soft and light, comfortable enough to leave on day to day. Worn alone it stays understated, and it layers cleanly with gold chains or cuffs. Adjustable and lightweight, made for steady everyday wear.",
    "price": 80,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0811_color_navyblue_01.jpg?v=1782754453",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0811_color_navyblue_02.jpg?v=1782754464",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0811_color_navyblue_03.jpg?v=1782754474"
    ],
    "category": "Bracelets & Cuffs",
    "categorySlug": "bracelets",
    "tags": [
      "craftsmanship:RopeB",
      "gender:female",
      "gender:male",
      "Gold",
      "Rope"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "screw-cuff-rope-bracelet-gold-tone-polished-navy-os-navy-blue-v1",
        "title": "Navy Blue / O/S",
        "price": 80,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "screw-cuff-rope-bracelet-silver-tone-polished-red-os-red",
    "title": "Screw Cuff Rope Bracelet Silver Tone Polished Red OS Red",
    "slug": "screw-cuff-rope-bracelet-silver-tone-polished-red-os-red",
    "description": "A braided nylon rope bracelet in a clear, saturated red, set against polished silver-tone hardware. A sliding knot lets you adjust the fit, so it sits secure wherever feels right. The braid keeps it s",
    "longDescription": "A braided nylon rope bracelet in a clear, saturated red, set against polished silver-tone hardware. A sliding knot lets you adjust the fit, so it sits secure wherever feels right. The braid keeps it soft, light, and easy to wear from morning to night. The red reads clean and modern rather than loud, warm against the cool, polished metal. It brings contrast to a wrist stack and holds its own worn solo. Adjustable, lightweight, and as natural with silver as it is with leather.",
    "price": 75,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0810_color_red_01.jpg?v=1782754486",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0810_color_red_02.jpg?v=1782754498",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0810_color_red_03.jpg?v=1782754514"
    ],
    "category": "Bracelets & Cuffs",
    "categorySlug": "bracelets",
    "tags": [
      "craftsmanship:RopeB",
      "gender:female",
      "gender:male",
      "Rope",
      "Silver"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "screw-cuff-rope-bracelet-silver-tone-polished-red-os-red-v1",
        "title": "Red / O/S",
        "price": 75,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "screw-cuff-rope-bracelet-silver-tone-polished-navy-os-navy-blue",
    "title": "Screw Cuff Rope Bracelet Silver Tone Polished Navy OS Navy Blue",
    "slug": "screw-cuff-rope-bracelet-silver-tone-polished-navy-os-navy-blue",
    "description": "A braided nylon rope bracelet in deep, even navy, finished with polished silver-tone hardware. A sliding knot adjusts the fit, tightening or loosening so it rests close at the wrist. The tightly woven",
    "longDescription": "A braided nylon rope bracelet in deep, even navy, finished with polished silver-tone hardware. A sliding knot adjusts the fit, tightening or loosening so it rests close at the wrist. The tightly woven cord stays soft and light against the skin, with a fine texture next to the polished metal. Navy sits quietly with almost anything, an easy anchor in a stack or a calm note worn on its own. Adjustable and lightweight, made to stay on through the daily rotation.",
    "price": 75,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0810_color_navyblue_01.jpg?v=1782754522",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0810_color_navyblue_02.jpg?v=1782754528",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0810_color_navyblue_03.jpg?v=1782754535"
    ],
    "category": "Bracelets & Cuffs",
    "categorySlug": "bracelets",
    "tags": [
      "craftsmanship:RopeB",
      "gender:female",
      "gender:male",
      "Rope",
      "Silver"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "screw-cuff-rope-bracelet-silver-tone-polished-navy-os-navy-blue-v1",
        "title": "Navy Blue / O/S",
        "price": 75,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "screw-cuff-rope-bracelet-silver-tone-polished-light-blue-os-light-blue",
    "title": "Screw Cuff Rope Bracelet Silver Tone Polished Light Blue OS Light Blue",
    "slug": "screw-cuff-rope-bracelet-silver-tone-polished-light-blue-os-light-blue",
    "description": "A braided nylon rope bracelet finished with polished silver-tone hardware. The cord is woven in a soft, washed light blue that stays easy against the bright metal. A sliding knot lets you tighten or l",
    "longDescription": "A braided nylon rope bracelet finished with polished silver-tone hardware. The cord is woven in a soft, washed light blue that stays easy against the bright metal. A sliding knot lets you tighten or loosen the fit, so it sits exactly where you want it on the wrist. The braid gives it a fine, even texture and a comfortable hold that moves with you. On its own it keeps a low, woven profile, and it layers just as well with chains or a cuff. Adjustable, lightweight, and made for steady everyday wear.",
    "price": 75,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0810_color_lightblue_01.jpg?v=1782754540",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0810_color_lightblue_02.jpg?v=1782754548",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0810_color_lightblue_03.jpg?v=1782754551"
    ],
    "category": "Bracelets & Cuffs",
    "categorySlug": "bracelets",
    "tags": [
      "craftsmanship:RopeB",
      "gender:female",
      "gender:male",
      "Rope",
      "Silver"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "screw-cuff-rope-bracelet-silver-tone-polished-light-blue-os-light-blue-v1",
        "title": "Light Blue / O/S",
        "price": 75,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "ames-leather-bracelet-sterling-silver-black",
    "title": "Ames Leather Bracelet Sterling Silver Black",
    "slug": "ames-leather-bracelet-sterling-silver-black",
    "description": "A black leather bracelet with a round braided cord and a polished sterling silver hook clasp. The braid runs evenly along its length, giving the leather a textured surface and a flexible, broken-in fe",
    "longDescription": "A black leather bracelet with a round braided cord and a polished sterling silver hook clasp. The braid runs evenly along its length, giving the leather a textured surface and a flexible, broken-in feel from the start. It wears close to the wrist, smooth where the silver end caps meet the leather. The hook clasp opens and closes with a clean, secure catch. Worn on its own or layered with chain and beads, it adds quiet texture against polished metal and wears easily day to day.",
    "price": 95,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0779_color_black_01.jpg?v=1781724866",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0779_color_black_02.jpg?v=1781724873",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0779_color_black_03.jpg?v=1781724880"
    ],
    "category": "Bracelets & Cuffs",
    "categorySlug": "bracelets",
    "tags": [
      "craftsmanship:LeatherB",
      "gender:male",
      "Silver"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "ames-leather-bracelet-sterling-silver-black-v1",
        "title": "Black / M",
        "price": 95,
        "available": false
      },
      {
        "id": "ames-leather-bracelet-sterling-silver-black-v2",
        "title": "Black / L",
        "price": 95,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "avi-bracelet-gold-vermeil-wheishi-beads-red",
    "title": "Avi Bracelet Gold Vermeil with Heishi Beads Red",
    "slug": "avi-bracelet-gold-vermeil-wheishi-beads-red",
    "description": "A red heishi bead bracelet finished with warm gold vermeil hardware and a stripe of white and turquoise beads flanking the toggle. The red runs bright and even down the strand, lifted by the soft glin",
    "longDescription": "A red heishi bead bracelet finished with warm gold vermeil hardware and a stripe of white and turquoise beads flanking the toggle. The red runs bright and even down the strand, lifted by the soft glint of the clasp. It sits smooth and light on the wrist, easy to wear on its own or layered with a chain. The vermeil toggle holds its shine through regular wear. The beaded construction stays relaxed and unfussy, a warm everyday piece with just enough color to register.",
    "price": 125,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0813_color_red_01.jpg?v=1781732066",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0813_color_red_02.jpg?v=1781732056",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/101-0813_color_red_03.jpg?v=1781732060"
    ],
    "category": "Bracelets & Cuffs",
    "categorySlug": "bracelets",
    "tags": [
      "craftsmanship:Bracelets",
      "gender:female",
      "gender:male",
      "Gold"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "avi-bracelet-gold-vermeil-wheishi-beads-red-v1",
        "title": "Red / S",
        "price": 125,
        "available": false
      },
      {
        "id": "avi-bracelet-gold-vermeil-wheishi-beads-red-v2",
        "title": "Red / M",
        "price": 125,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "kai-onyx-sunglass-safety-sterling-silver-blackwhite",
    "title": "Kai Onyx Sunglass Safety Sterling Silver Blackwhite",
    "slug": "kai-onyx-sunglass-safety-sterling-silver-blackwhite",
    "description": "Stand out in effortless style with the Kai Onyx Sunglass Safetys, a lightweight accessory that subtly adds color and focus to your look.",
    "longDescription": "Stand out in effortless style with the Kai Onyx Sunglass Safetys, a lightweight accessory that subtly adds color and focus to your look.",
    "price": 95,
    "images": [
      "https://cdn.shopify.com/s/files/1/1994/2941/files/121-0014_color_blackwhite_01.jpg?v=1728607500",
      "https://cdn.shopify.com/s/files/1/1994/2941/files/121-0014_color_blackwhite_02.jpg?v=1728607498"
    ],
    "category": "Accessories",
    "categorySlug": "accessories",
    "tags": [
      "Beads",
      "Discontinued",
      "gender:female",
      "gender:male"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "kai-onyx-sunglass-safety-sterling-silver-blackwhite-v1",
        "title": "Black/White / O/S",
        "price": 95,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "automatic-sport-timer-42mm-limited-edition-bronze-0923",
    "title": "Automatic Sport Timer, 42mm, Limited Edition Bronze",
    "slug": "automatic-sport-timer-42mm-limited-edition-bronze-0923",
    "description": "This extraordinary bronze Automatic Sport Timer is limited to 688 pieces worldwide. It combines an automatic movement with an elegant vintage look. A stunning sunray dial displaying a day date is sur",
    "longDescription": "This extraordinary bronze Automatic Sport Timer is limited to 688 pieces worldwide. It combines an automatic movement with an elegant vintage look. A stunning sunray dial displaying a day date is surrounded by a matching blue bezel ring, coated in ceramic. The limited edition comes as a set with both a brown leather strap and an additional navy-blue cut-to-fit strap, adorned with an IP bronze signature buckle. The two different straps allow for a more sportive and a more elegant look creating great versatility for the wearer. Bronze is a combination of copper which symbolizes luck and tin which represents durability. Perfect for the outdoor explorer.",
    "price": 1795,
    "images": [
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0923.SET-S90-1080px-_2023.jpg?v=1727319441",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0923.SET-NVS-1080px-_2023.jpg?v=1727319432",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0923.SET-S90-V1-1080px-_2023.jpg?v=1727319442",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0923.SET-SIS-V1-1080px-_2023.jpg?v=1727319435",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0923.SET-CBS-1080px-_2023.jpg?v=1727319438",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0923.SET-DTS1-1080px-_2023_0125eb29-042f-436e-8d07-df4df4ef628d.jpg?v=1727319430",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0923.SET-DTS2-1080px-_2023_2c140e72-6ce3-446d-8682-3fbffdaf02b6.jpg?v=1727319433",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0923.SET-UVS1-1080px-_2023_ba95504f-7e8a-4098-a207-3f6774cf51ed.jpg?v=1727319436",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0923.SET-UVS2-1080px-_2023.jpg?v=1727319439",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0923.SET-PAK-1080px-_2023_-V2.jpg?v=1727319429"
    ],
    "category": "Watches",
    "categorySlug": "watches",
    "tags": [
      "Automatic Sport Timer Collection",
      "Dress Watches",
      "Limited Edition",
      "Movement Automatic",
      "SET"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "automatic-sport-timer-42mm-limited-edition-bronze-0923-v1",
        "title": "One Size",
        "price": 1795,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "automatic-0920-bronze-limited-edition-0927",
    "title": "Automatic Sport Timer, 42mm, Limited Edition Bronze",
    "slug": "automatic-0920-bronze-limited-edition-0927",
    "description": "Description\n\nLuminox’s Automatic Sports Timer Bronze with soft Italian leather strap is the perfect unique Christmas gift. Not only are there only 500 pieces made worldwide, but the bronze material wi",
    "longDescription": "Description\n\nLuminox’s Automatic Sports Timer Bronze with soft Italian leather strap is the perfect unique Christmas gift. Not only are there only 500 pieces made worldwide, but the bronze material will also oxidize, thus changing color slightly over time. The “ombre” effect of the dial completes this watch in giving it its unique distinctive vintage look.\n\n\nMore Details\n\nOrigin: Swiss Made\nAlways visible: Constant glow for up to 25 years\nFunction: Day date\nMovement: Swiss automatic\nCaliber: SELLITA SW 220-1\nWater resistance: 200 meters / 660 feet / 20 ATM\nCase diameter: 42 mm\nBezel: Unidirectional rotating\nCase material: 316L Stainless steel\nCase back: 316L Stainless steel screw in see through\nCrystal / glass material: Sapphire crystal, anti-reflective coating\nCrown: Screw in, crown protected\nStrap / bracelet: genuine leather\nStrap / bracelet buckle: 316L Stainless steel\nLug width: 24 mm\nCase height: 13 mm\nWeight: 95 g\nApproximate battery life span: {Battery_Lifespan}",
    "price": 1695,
    "images": [
      "https://cdn.shopify.com/s/files/1/2423/1151/files/xs.0927-LastYear.png?v=1702480754",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.0927-NVS-_2022.png?v=1702480648",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.0927-DTS-V2-1080px-_2022.jpg?v=1702480648",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.0927-UVS-V3-1080px-_2022.jpg?v=1702480648",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.0927-UVS-V2-1080px-_2022.jpg?v=1702480648",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.0927-DTS-V1-1080px-_2022.jpg?v=1702480648",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.0927-C80-1080px-_2022.jpg?v=1702480648",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.0927-CBS-_2020.jpg?v=1702480648",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/FE2401.70BR-1080px-_2022.jpg?v=1702480648",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.0927-SIS-V1-1080px-_2022.jpg?v=1702480648",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.0927-UVS-V1-1080px-_2022.jpg?v=1702480648",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.0927-SIS-V2-1080px-_2022.jpg?v=1702480648"
    ],
    "category": "Watches",
    "categorySlug": "watches",
    "tags": [
      "Case Stainless Steel",
      "Limited Edition",
      "Movement Automatic",
      "NotBlackFriday",
      "Sapphire Crystal",
      "Series SEA",
      "Size 24 mm",
      "Size 42 mm",
      "Strap",
      "Strap Genuine Leather",
      "Water Resistant 200 m"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "automatic-0920-bronze-limited-edition-0927-v1",
        "title": "One Size",
        "price": 1695,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "adventure-watch-43-mm-outdoor-explorer-watch-1301",
    "title": "Adventure Watch, 43 mm, Outdoor Explorer Watch",
    "slug": "adventure-watch-43-mm-outdoor-explorer-watch-1301",
    "description": "Adventure Watch, 43 mm, Outdoor Explorer Watch",
    "longDescription": "Adventure Watch, 43 mm, Outdoor Explorer Watch",
    "price": 795,
    "images": [
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.1301-S90-1080px-_2026.jpg?v=1783331067",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.1301-NVS-1080px-_2026.jpg?v=1783331054",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.1301-CBS-1080px-_2026.jpg?v=1783331008",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.1301-SIS-1080px-_2026.jpg?v=1783331081",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.1301-DTS-1080px-_2026.jpg?v=1783331025",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/FEX.1300.20Q.K-STS-1080px-_2026.jpg?v=1783330997",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.1301-GRP-1080px-_2026.jpg?v=1783331037",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.1301-UVS2-1080px-_2026.jpg?v=1783331250",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.1301-UVS1-1080px-_2026.jpg?v=1783331236"
    ],
    "category": "Watches",
    "categorySlug": "watches",
    "tags": [
      "Adventure Watch",
      "Movement Quartz",
      "New",
      "Outdoor Watches",
      "Series LAND"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "adventure-watch-43-mm-outdoor-explorer-watch-1301-v1",
        "title": "One Size",
        "price": 795,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "adventure-watch-43-mm-outdoor-explorer-watch-1301-lg",
    "title": "Adventure Watch, 43 mm, Outdoor Explorer Watch",
    "slug": "adventure-watch-43-mm-outdoor-explorer-watch-1301-lg",
    "description": "Adventure Watch, 43 mm, Outdoor Explorer Watch",
    "longDescription": "Adventure Watch, 43 mm, Outdoor Explorer Watch",
    "price": 795,
    "images": [
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.1301.LG-S90-1080px-_2026.jpg?v=1783331204",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.1301.LG-NVS-1080px-_2026.jpg?v=1783331189",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.1301.LG-CBS-1080px-_2026.jpg?v=1783331141",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.1301.LG-SIS-1080px-_2026.jpg?v=1783331217",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.1301.LG-DTS-1080px-_2026.jpg?v=1783331156",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/FEX.1300.70Q.K-STS-1080px-_2026.jpg?v=1783331128",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.1301.LG-KVP-1080px-_2026.jpg?v=1783359198",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.1301.LG-UVS1-1080px-_2026.jpg?v=1783331096",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.1301.LG-UVS2-1080px-_2026.jpg?v=1783331115"
    ],
    "category": "Watches",
    "categorySlug": "watches",
    "tags": [
      "Adventure Watch",
      "Movement Quartz",
      "New",
      "Outdoor Watches",
      "Series LAND"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "adventure-watch-43-mm-outdoor-explorer-watch-1301-lg-v1",
        "title": "One Size",
        "price": 795,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "navy-seal-chronograph-3597",
    "title": "Navy SEAL Chronograph, 45mm, Military Dive Watch, Green",
    "slug": "navy-seal-chronograph-3597",
    "description": "Description\n\n \n\n\n\n\nOrigin: Swiss Made\nAlways Visible: Permanent glow for up to 25 years\nCase diameter: 45mm\nFunction: Chronograph with date\nWater resistance (meters, feet, ATM): 200 / 660 / 20\nMovemen",
    "longDescription": "Description\n\n \n\n\n\n\nOrigin: Swiss Made\nAlways Visible: Permanent glow for up to 25 years\nCase diameter: 45mm\nFunction: Chronograph with date\nWater resistance (meters, feet, ATM): 200 / 660 / 20\nMovement: Swiss quartz\nHousing material: CARBONOX™\nBezel: Unidirectional rotating\nCase back: 316L stainless steel screwed on\nGlass: Hardened mineral glass (550-650 Vickers)\nCrown: double seal and crown protection\nStrap: rubber\nLug width: 24 mm\nHeight: 14mm\nWeight: 80g",
    "price": 537,
    "images": [
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3597.jpg?v=1783633406",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3597_NVS_1080.png?v=1783633471",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/3597.F-XS-HOS-V1_1080.png?v=1783633422",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/3597-XS-MDS-ML-_2018.jpg?v=1645046159",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3597_C80_1080.png?v=1783633457",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3597_FTS_1080.png?v=1783633439"
    ],
    "category": "Watches",
    "categorySlug": "watches",
    "tags": [
      "Case CARBONOX™",
      "Color Black",
      "Color Green",
      "Final Sale",
      "Military Watches",
      "Movement Chronograph",
      "Movement Quartz",
      "Navy SEAL Chronograph Collection",
      "Navy SEAL Collection",
      "NotBlackFriday",
      "Price $100 - $500",
      "Series SEA",
      "Size 45 mm",
      "spo-disabled",
      "Style Dive Watches"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "navy-seal-chronograph-3597-v1",
        "title": "One Size",
        "price": 537,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "pacific-diver-3127",
    "title": "Pacific Diver, 44 mm, Diver Watch - 3137",
    "slug": "pacific-diver-3127",
    "description": "Description\nLuminox self-powered illumination Superluminova dial markings\n\n\nMore Details\n\n\nOrigin: Swiss Made\n\nAlways Visible: Constant glow for up to 25 years\n\nSize of case (diameter): 44 mm\n\nFunctio",
    "longDescription": "Description\nLuminox self-powered illumination Superluminova dial markings\n\n\nMore Details\n\n\nOrigin: Swiss Made\n\nAlways Visible: Constant glow for up to 25 years\n\nSize of case (diameter): 44 mm\n\nFunction: Time Date\n\nWater resistance (meters, feet, ATM): 200 / 660 / 20\n\nMovement: Swiss Quartz\n\nCase material: 316L Stainless steel\n\nBezel: Uni-directional rotating\n\nCase back: 316L Stainless steel screw in\n\nCrystal glass material: Sapphire crystal, anti-reflective coating\n\nCrown: Screw in, double security gasket, crown protected\n\nStrap / bracelet: 316L Stainless steel\n\n\nLug width: 24 mm\n\nCase height: 12 mm\n\nWeight: 175 g",
    "price": 626.5,
    "images": [
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3137-S90-1080px-_2021.png?v=1689000568",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3137-NVS-1080px-_2021.jpg?v=1689000567",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.3137-CBS-_2021.jpg?v=1689000313",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.3137-SIS-_2021.jpg?v=1689000313",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.3137-MDS-1080px-_2021.jpg?v=1689000313",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.3137-UVS-_2021.jpg?v=1689000313",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/Prd_LX_SM_XS.3137-1_1080px.jpg?v=1689000313"
    ],
    "category": "Watches",
    "categorySlug": "watches",
    "tags": [
      "30% OFF",
      "Color Silver",
      "Dive Watches",
      "Dress Watches",
      "Final Sale",
      "NotBlackFriday",
      "Pacific Diver 3120 Collection",
      "Pacific Diver Collection",
      "Series SEA",
      "Size 44 mm",
      "Strap Rubber",
      "Style Dive Watches"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "pacific-diver-3127-v1",
        "title": "One Size",
        "price": 626.5,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "navy-seal-3603",
    "title": "Navy SEAL 3600, 45 mm, Dive Watch - 3603",
    "slug": "navy-seal-3603",
    "description": "Description\nLuminox self-powered illumination\n\n\nMore Details\n\nOrigin: Swiss Made\nAlways Visible: Constant glow for up to 25 years\nSize of case (diameter): 45 mm\nFunction: Time Date\nWater resistance",
    "longDescription": "Description\nLuminox self-powered illumination\n\n\nMore Details\n\nOrigin: Swiss Made\nAlways Visible: Constant glow for up to 25 years\nSize of case (diameter): 45 mm\nFunction: Time Date\nWater resistance (meters, feet, ATM): 200 / 660 / 20\nMovement: Swiss Quartz\nCase material: CARBONOX™\nBezel: Uni-directional rotating\nCase back: 316L Stainless steel screw in\nCrystal glass material: Sapphire crystal, anti-reflective coating with magnifying loupe at date window\nCrown: Screw in, double security gasket, crown protected\nStrap / bracelet: Rubber\nLug width: 24 mm\nCase height: 14 mm\nWeight: 75 g",
    "price": 447,
    "images": [
      "https://cdn.shopify.com/s/files/1/2423/1151/files/luminox-navy-seal-45-mm-dive-watch-3603_4f0b405f-e9d6-4018-a2cf-99c93c387676.png?v=1688999366",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/luminox-navy-seal-45-mm-dive-watch-3603-1.jpg?v=1741712086",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/3603_FACE_ANGLE.png?v=1741712086",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/3603_SIDE.png?v=1688999320",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/3603_BACK.png?v=1688999320",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/3603-XS-MDS-IMPORTANT_FOR_ONLINE_USE_ONLY.png?v=1688999320",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/3603_CLOSEUP.png?v=1688999320",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/3603_STRAP.png?v=1688999320"
    ],
    "category": "Watches",
    "categorySlug": "watches",
    "tags": [
      "Case CARBONOX™",
      "Color Black",
      "Color Blue",
      "Color Orange",
      "Dive Watches",
      "Final Sale",
      "Material CARBONOX™",
      "Movement Quartz",
      "Navy SEAL 3600 Collection",
      "Navy SEAL Collection",
      "NotBlackFriday",
      "Outdoor Watches",
      "Price $100 - $500",
      "Series SEA",
      "Size 45 mm",
      "Strap Rubber",
      "Style Dive Watches",
      "Style Outdoor Watches",
      "Water Resistant 200 m"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "navy-seal-3603-v1",
        "title": "One Size",
        "price": 447,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "navy-seal-chronograph-3583",
    "title": "Navy SEAL Chronograph, 45mm, Military Dive Watch, Blue",
    "slug": "navy-seal-chronograph-3583",
    "description": "Description\n\n45 mm\nCARBONOX™ case and\n316L stainless steel case backCARBONOX™, unidirectional rotating bezel, at 12h fitted with a protected colored light tube with sapphire crystalTempered scratch re",
    "longDescription": "Description\n\n45 mm\nCARBONOX™ case and\n316L stainless steel case backCARBONOX™, unidirectional rotating bezel, at 12h fitted with a protected colored light tube with sapphire crystalTempered scratch resistant mineral crystal\n\nMovement RONDA 5030.D HH1\n\nWater resistant to 200 meters, 20 ATM, 660 feet, individually tested\n\n\n\n\nBlack Rubber signature strap with stainless steel brushed signature buckle, 24/22mm\nHeight: 14.80mm\nWeight: 84gr\n\n\n\n\nMore Details\n\n\nLuminox self-powered illumination, constant glow for up to 25 years in any light conditionSwiss Made",
    "price": 537,
    "images": [
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3583_S90_1080.png?v=1783633547",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3583_NVS_1080.png?v=1783633498",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/Copy_of_3583.F-XS-HOS.jpg?v=1783633485",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/3583-XS-MDS-ML-_2018.jpg?v=1741711793",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3583_C80_1080.png?v=1783633531",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3583_FTS_1080.png?v=1783633515"
    ],
    "category": "Watches",
    "categorySlug": "watches",
    "tags": [
      "Case CARBONOX™",
      "Color Black",
      "Color Blue",
      "Final Sale",
      "Military Watches",
      "Movement Chronograph",
      "Movement Quartz",
      "Navy SEAL Chronograph Collection",
      "Navy SEAL Collection",
      "NotBlackFriday",
      "Price $100 - $500",
      "Series SEA",
      "Size 45 mm",
      "spo-disabled",
      "Style Dive Watches"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "navy-seal-chronograph-3583-v1",
        "title": "One Size",
        "price": 537,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "ice-sar-arctic-1003-ice",
    "title": "ICE SAR Arctic, 46 mm, Outdoor Adventure Watch - 1003.ICE",
    "slug": "ice-sar-arctic-1003-ice",
    "description": "Description\nLuminox is the Official Partner of ICE SAR Luminox self-powered illumination, constant glow for up to 25 years in any light condition.\nMore Details:\n\n\nOrigin: Swiss Made\n\nAlways Visible: C",
    "longDescription": "Description\nLuminox is the Official Partner of ICE SAR Luminox self-powered illumination, constant glow for up to 25 years in any light condition.\nMore Details:\n\n\nOrigin: Swiss Made\n\nAlways Visible: Constant glow for up to 25 years\n\nSize of case (diameter): 46 mm\n\nFunction: Time Date\n\nWater resistance (meters, feet, ATM): 200 / 660 / 20\n\nMovement: Swiss Quartz\n\nCase material: CARBONOX\n\nBezel: Fixed\n\nCase back: 316L Stainless steel screw on\n\nCrystal glass material: Sapphire crystal, anti-reflective coating\n\nCrown: Double security gasket, crown protected\n\nStrap / bracelet: Rubber\n\nLug width: 24 mm\n\nCase height: 13 mm\n\nWeight: 76 g",
    "price": 417,
    "images": [
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.1003.ICE.png?v=1688995637",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.1003.ICE_1.png?v=1688995637",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/LUM_ICE_DYNAMIC.png?v=1688995517",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XL.1003.ICE-DTS-V2-1080x1080px-_2019.jpg?v=1688995517",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/LUM_ICE_SIDE.png?v=1688995517",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/LUM_ICE_BACK.png?v=1688995517",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/LUM_ICE_STRAP.png?v=1688995517",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XL.1003.ICE-UVS-1080x1080px-_2019.jpg?v=1688995517"
    ],
    "category": "Watches",
    "categorySlug": "watches",
    "tags": [
      "Case CARBONOX™",
      "Final Sale",
      "ICE SAR Arctic Collection",
      "NotBlackFriday",
      "Outdoor Watches",
      "Sapphire Crystal",
      "Series LAND",
      "Strap Rubber",
      "Style Outdoor Watches"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "ice-sar-arctic-1003-ice-v1",
        "title": "One Size",
        "price": 417,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "navy-seal-foundation-3220-43-mm-military-dive-watch-3228",
    "title": "Navy SEAL Foundation 3220, 43 mm, Military Dive Watch",
    "slug": "navy-seal-foundation-3220-43-mm-military-dive-watch-3228",
    "description": "Navy SEAL Foundation 3220, 43 mm, Military Dive Watch",
    "longDescription": "Navy SEAL Foundation 3220, 43 mm, Military Dive Watch",
    "price": 925,
    "images": [
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3228.NSF-S90-1080px-_2026_f4539af6-111b-4341-b0cd-ab8f7fd88b2b.jpg?v=1782315856",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3228.NSF-NVS-1080px-_2026_9f89a20c-fdd4-48c0-a7b9-f72db0df37ed.jpg?v=1782315837",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3228.NSF-DTS-1080px-_2026_5b1ae0b0-7cd6-4e20-8d33-ce35053def4a.jpg?v=1782315822",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3228.NSF-SIS-1080px-_2026_e732cf17-93be-4835-b4e0-86b3be3c884a.jpg?v=1782315869",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3228.NSF-CBS-1080px-_2026_5dc17426-bd70-4300-a0b8-3909c0cd1b1a.jpg?v=1782315809",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3228.NSF-UVS-1080px-_2026_510c4d5e-a410-4d2f-aa46-7904f54f8799.jpg?v=1782315885",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/FMX.3200.IPH.K-STS-1080px-_2026_da09d5d9-d2ed-4b95-b403-dcf362f1be1f.jpg?v=1782315794"
    ],
    "category": "Watches",
    "categorySlug": "watches",
    "tags": [
      "Dive Watches",
      "Military Watches",
      "Movement Quartz",
      "Navy SEAL Collection",
      "Navy SEAL Foundation",
      "New",
      "Series SEA"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "navy-seal-foundation-3220-43-mm-military-dive-watch-3228-v1",
        "title": "One Size",
        "price": 925,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "pacific-diver-dive-watch-44-mm",
    "title": "Pacific Diver, Dive Watch, 44 mm",
    "slug": "pacific-diver-dive-watch-44-mm",
    "description": "Description\nThe Pacific Diver is an appealing casual watch for outdoor explorers, as well as for everyday wear, while remaining true to the Luminox brand DNA. Combining a stainless steel case, togethe",
    "longDescription": "Description\nThe Pacific Diver is an appealing casual watch for outdoor explorers, as well as for everyday wear, while remaining true to the Luminox brand DNA. Combining a stainless steel case, together with a CARBONOX™ bezel, results in an eye-catching fusion of materials. A vivid yellow dial with black indices and hands is combined with a matching yellow cut-to-fit rubber strap for fun summer style. As with any Luminox, it features our cutting-edge Luminox Light Technology, for self-powered illumination for up to 25 years.\nDetails:\n\n\nOrigin: Swiss Made\n\nAlways Visible: Constant glow for up to 25 years in any light condition\n\nSize/Diameter: 44 mm\n\nWater Resistance: 200 meters, 20 ATM, 660 feet, individually tested\n\nMovement: Swiss Quartz\n\nCase: 316L Stainless steel\n\nBezel: CARBONOX™ uni-directional rotating\n\nCase back: 316L Stainless steel screw in\n\nCrystal: Sapphire crystal, anti-reflective coating\n\nCrown: Screw in, double security gasket, crown protected\n\nStrap/Bracelet: Rubber\n\nLug Width: 24 mm\n\nHeight: 12 mm\n\nWeight:  106 g",
    "price": 477,
    "images": [
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3125-S90-1080px-_2023.jpg?v=1690572918",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3125-NVS-1080px-_2023.jpg?v=1690572921",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3125-DTS2-1080px-_2023.jpg?v=1690572921",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3125-UVS1-1080px-_2023.jpg?v=1690572917",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3125-SIS-V1-1080px-_2023.jpg?v=1690572920",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3125-C80-1080px-_2023.jpg?v=1690572919",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3125-CBS-1080px-_2023.jpg?v=1690572922",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3125-DTS1-1080px-_2023.jpg?v=1690572921",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3125-AVS-1080px-_2023.jpg?v=1690572920",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3125-SIS-1080px-_2023.jpg?v=1690572919",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3125-UVS2-1080px-_2023.jpg?v=1690572920"
    ],
    "category": "Watches",
    "categorySlug": "watches",
    "tags": [
      "Case Stainless Steel",
      "Color Yellow",
      "Cyberweek 2023",
      "Final Sale",
      "NotBlackFriday",
      "Pacific Diver",
      "Pacific Diver 3120 Collection",
      "Pacific Diver Collection",
      "Pre-Black Friday Deals",
      "Series SEA",
      "Up to 30",
      "Water Resistant 200 m"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "pacific-diver-dive-watch-44-mm-v1",
        "title": "One Size",
        "price": 477,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "original-navy-seal-evo-watch-3001",
    "title": "Original Navy SEAL EVO, Military Watch, 43mm",
    "slug": "original-navy-seal-evo-watch-3001",
    "description": "Description\nThe 3000 EVO Series Honors the Watch that Started it all. Back in 1994, Luminox developed a watch with the SEALs, listening to their needs and working together with them to create the ulti",
    "longDescription": "Description\nThe 3000 EVO Series Honors the Watch that Started it all. Back in 1994, Luminox developed a watch with the SEALs, listening to their needs and working together with them to create the ultimate timepiece. The result was the Navy SEAL 3001, the only watch officially licensed by the US Navy and created with their authorization and approval. Today, many Navy SEALs wear this watch as they perform operations around the world. Luminox reintroduces the watch that started it all.\nWater-resistant to 200 meters, the 3001 EVO watches are available in three different variations: Navy Blue, Old Radium, and Black Out. Powered by a sophisticated and extremely precise Swiss Made quartz movement, the textured dials feature a date aperture at 3 o’clock. The shaped hands are equipped with Luminox Light Technology, including the second hand, which is red-tipped for additional visibility. The luminous tubes are on each of the hour markers, as well as at 12 o’clock on the unidirectional turning bezel, so you will always be able to see this timepiece, no matter the conditions.\nThe Old Radium colorway is a nostalgic nod to a time when all luminous watches were accomplished with Radium, a material with a unique glow that was phased out of watch production in 1968.\n \nMore Details\n\nOrigin: Swiss Made\nAlways Visible: Constant glow for up to 25 years\nSize of case (diameter): 43 mm\nFunction: Time Date\nWater resistance (meters, feet, ATM): 200 / 660 / 20\nMovement: Swiss Quartz\nCase material: CARBONOX™\nBezel: Uni-directional rotating\nCase back: 316L Stainless steel screw in\nCrystal glass material: Sapphire crystal, anti-reflective coating\nCrown: Screw in, double security gasket, crown protected\nStrap / bracelet: Rubber\nLug width: 21 mm\nCase height: 13 mm\nWeight: 50 g",
    "price": 437.5,
    "images": [
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3001.EVO.OR-S90-1080px-_2021.png?v=1688998322",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3001.EVO.OR-NVS-1080px-_2021.jpg?v=1688998322",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.3001.EVO.OR-C80-_2021.jpg?v=1688998322",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.3001.EVO.OR-DET2-_2021.jpg?v=1688998322",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.3001.EVO.OR-SIS-_2021.jpg?v=1688998322",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.3001.EVO.OR-DET1-_2021.jpg?v=1688998320",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3007.EVO.S-CBS-1080px-_2022_4db2de34-57f9-497e-ae3b-408fc90980ee.jpg?v=1715264952"
    ],
    "category": "Watches",
    "categorySlug": "watches",
    "tags": [
      "Case Carbon Compound",
      "Case CARBONOX™",
      "Color Black",
      "Final Sale",
      "Material PU",
      "Movement Quartz",
      "Navy SEAL Collection",
      "NotBlackFriday",
      "Original Navy SEAL EVO Collection",
      "Price $100 - $500",
      "Series SEA",
      "Size 43 mm",
      "Strap Rubber",
      "Style Dive Watches",
      "Water Resistant 200 m"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "original-navy-seal-evo-watch-3001-v1",
        "title": "One Size",
        "price": 437.5,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "navy-seal-3503-f-new",
    "title": "Navy SEAL 3500, 45 mm, Dive Watch - 3503",
    "slug": "navy-seal-3503-f-new",
    "description": "Description\nLuminox self-powered illumination\n\n\nMore Details\n\nOrigin: Swiss Made\nAlways Visible: Constant glow for up to 25 years\nSize of case (diameter): 45 mm\nFunction: Time Date\nWater resistance",
    "longDescription": "Description\nLuminox self-powered illumination\n\n\nMore Details\n\nOrigin: Swiss Made\nAlways Visible: Constant glow for up to 25 years\nSize of case (diameter): 45 mm\nFunction: Time Date\nWater resistance (meters, feet, ATM): 200 / 660 / 20\nMovement: Swiss Quartz\nCase material: CARBONOX™\nBezel: Uni-directional rotating\nCase back: 316L Stainless steel screw on\nCrystal glass material: Hardened mineral crystal (550-650 Vickers)\nCrown: Screw in, double security gasket, crown protected\n\nStrap / bracelet: Rubber\nLug width: 24 mm\nCase height: 14 mm\nWeight: 71 g",
    "price": 416.5,
    "images": [
      "https://cdn.shopify.com/s/files/1/2423/1151/files/luminox-navy-seal-45-mm-dive-watch-3503-f.png?v=1688998999",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/luminox-navy-seal-45-mm-dive-watch-3503-f-1.jpg?v=1688998786",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/3503_CORNER.png?v=1688998786"
    ],
    "category": "Watches",
    "categorySlug": "watches",
    "tags": [
      "30% OFF",
      "Case Carbon Compound",
      "Case CARBONOX™",
      "Color Black",
      "Final Sale",
      "Movement Quartz",
      "Navy SEAL Collection",
      "NotBlackFriday",
      "Price $100 - $500",
      "Series SEA",
      "Size 45 mm",
      "Strap Rubber",
      "Style Dive Watches",
      "Water Resistant 200 m"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "navy-seal-3503-f-new-v1",
        "title": "One Size",
        "price": 416.5,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "volition-america-minuteman-dress-watch-42-mm",
    "title": "VOLITION AMERICA 'Minuteman', Dress Watch, 42 mm",
    "slug": "volition-america-minuteman-dress-watch-42-mm",
    "description": "The Luminox x VOLITION AMERICA Minuteman Watch combines authentic patriotism with a sporty look. This handsome watch's striking red, white, and blue fixed bezel pairs handsomely with the eye-catching",
    "longDescription": "The Luminox x VOLITION AMERICA Minuteman Watch combines authentic patriotism with a sporty look. This handsome watch's striking red, white, and blue fixed bezel pairs handsomely with the eye-catching blue dial, featuring a day date display and is finished with an American Flag pattern to give this special timepiece its patriotic flair. Luminox and VOLITION AMERICA partner to benefit a greater purpose: with each watch sold, a portion of proceeds benefit Folds of Honor — a nonprofit organization that supports families and spouses of fallen or disabled military heroes through educational scholarships.",
    "price": 745,
    "images": [
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0914.VOL-S90-_2024.jpg?v=1726238980",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0914.VOL-SIS1-_2024.jpg?v=1726238944",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0914.VOL-SIS2-_2024.jpg?v=1726238921",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0914.VOL-CBS-_2024.jpg?v=1726238894",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0914.VOL-DET1-_2024.jpg?v=1726238886",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0914.VOL-DET2-_2024.jpg?v=1726238861",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0914.VOL-UVS1-_2024.jpg?v=1726238849",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0914.VOL-UVS2-_2024.jpg?v=1726238825"
    ],
    "category": "Watches",
    "categorySlug": "watches",
    "tags": [
      "Best Seller",
      "Case Stainless Steel",
      "Dress Watches",
      "Movement Quartz",
      "Size 42 mm",
      "Strap Stainless Steel",
      "Volition America Collection"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "volition-america-minuteman-dress-watch-42-mm-v1",
        "title": "One Size",
        "price": 745,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "pacific-diver-chronograph-44mm-dive-watch-graphite-grey",
    "title": "Pacific Diver Chronograph, 44mm, Dive Watch, Graphite Grey",
    "slug": "pacific-diver-chronograph-44mm-dive-watch-graphite-grey",
    "description": "Pacific Diver Chronograph, 44mm, Dive Watch, Graphite Grey",
    "longDescription": "Pacific Diver Chronograph, 44mm, Dive Watch, Graphite Grey",
    "price": 895,
    "images": [
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3148-S90-1080px-_2026.jpg?v=1779364169",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3148-NVS-1080px-_2026.jpg?v=1779364156",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3148-CBS-1080px-_2026.jpg?v=1779364124",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3148-SIS-1080px-_2026.jpg?v=1779364185",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3148-DTS-1080px-_2026.jpg?v=1779364138",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3148-UVS-1080px-_2026.jpg?v=1779364109"
    ],
    "category": "Watches",
    "categorySlug": "watches",
    "tags": [
      "Dive Watches",
      "Movement Quartz",
      "New",
      "Pacific Diver Collection",
      "Series SEA"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "pacific-diver-chronograph-44mm-dive-watch-graphite-grey-v1",
        "title": "One Size",
        "price": 895,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "pacific-diver-chronograph-44mm-dive-watch-forest-green",
    "title": "Pacific Diver Chronograph, 44mm, Dive Watch, Forest Green",
    "slug": "pacific-diver-chronograph-44mm-dive-watch-forest-green",
    "description": "Pacific Diver Chronograph, 44mm, Dive Watch, Forest Green",
    "longDescription": "Pacific Diver Chronograph, 44mm, Dive Watch, Forest Green",
    "price": 895,
    "images": [
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3147-S90-1080px-_2026.jpg?v=1779364075",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3147-NVS-1080px-_2026.jpg?v=1779364062",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3147-CBS-1080px-_2026.jpg?v=1779364034",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3147-SIS-1080px-_2026.jpg?v=1779364094",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3147-DTS-1080px-_2026.jpg?v=1779364048",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.3147-UVS-1080px-_2026.jpg?v=1779364017"
    ],
    "category": "Watches",
    "categorySlug": "watches",
    "tags": [
      "Dive Watches",
      "Movement Quartz",
      "New",
      "Pacific Diver Collection",
      "Series SEA"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "pacific-diver-chronograph-44mm-dive-watch-forest-green-v1",
        "title": "One Size",
        "price": 895,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "luminox-x-volition-leatherback-sea-turtle-giant-44mm-dive-watch-0323-vol",
    "title": "VOLITION AMERICA Leatherback Sea Turtle Giant, 44 mm, Outdoor Watch, Navy Out",
    "slug": "luminox-x-volition-leatherback-sea-turtle-giant-44mm-dive-watch-0323-vol",
    "description": "Description\n\n\n\nThe Luminox X Volition America Leatherback Sea Turtle Giant comes in an exclusive colorway: Navy Out. The first-ever full Navy pallet makes a bold statement with its tonal camo dial and",
    "longDescription": "Description\n\n\n\nThe Luminox X Volition America Leatherback Sea Turtle Giant comes in an exclusive colorway: Navy Out. The first-ever full Navy pallet makes a bold statement with its tonal camo dial and red second-hand. The Volition logo is placed at 6 o'clock on the dial offering hardcore Luminox customers a watch that showcases their charitable spirit and devotion to the brand's DNA. Featuring a 44mm fiberglass compound case and water resistance up to 100 meters, this all-Navy Sea Turtle is equipped with the proven Luminox Light Technology lighting system. \"Always Visible\", self-powered, for up to 25 years. Luminox &amp; VOLITION AMERICA partner to benefit a greater purpose: with each watch sold a portion of proceeds benefit Folds of Honor — a nonprofit organization that supports families and spouses of fallen or disabled military heroes through educational scholarships.\nLearn more about our partnership with VOLITION AMERICA here.\n\nMore Details\n\nOrigin: Swiss Made\n\n\nAlways Visible: Constant glow for up to 25 years in any light condition\n\n\nSize/Diameter: 44mm\n\n\nWater Resistance: 100 meters, 10 ATM, 330 feet, individually tested\n\n\nMovement:  Ronda 515, HH6\n\n\nBattery/Battery life: 395 / 50 months\n\n\nCase: Navy Blue Fiber glass compound\n\n\nBezel:  Navy Blue Fiber glass compound, unidirectional rotating bezel with Super-Luminova at 12H\n\n\nCase back: 316L stainless steel\n\n\nCrystal: Mineral especially hardened\n\n\nCrown: IP Navy Blue plated 316L stainless steel, Double-Security Gasket\n\n\nHeight: 12.15mm\n\n\nWeight: 50g",
    "price": 495,
    "images": [
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0323.VOL-S90-_2022.jpg?v=1688088439",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0323.VOL-UVS-_2022.jpg?v=1688088440",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0323.VOL-C80-_2022.jpg?v=1688088440",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0323.VOL-CBS-_2022.jpg?v=1688088438",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/FP2201.40B-STS-_2020.jpg?v=1688088439"
    ],
    "category": "Watches",
    "categorySlug": "watches",
    "tags": [
      "30% OFF",
      "Case Carbon Compound",
      "Color Black",
      "Color Blue",
      "Leatherback SEA Turtle Collection",
      "Movement Quartz",
      "NotBlackFriday",
      "Outdoor Watches",
      "Price $100 - $500",
      "Series SEA",
      "Strap Rubber",
      "Style Outdoor Watches"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "luminox-x-volition-leatherback-sea-turtle-giant-44mm-dive-watch-0323-vol-v1",
        "title": "One Size",
        "price": 495,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "leatherback-sea-turtle-giant",
    "title": "Leatherback Sea Turtle Giant, 44 mm, Outdoor Watch",
    "slug": "leatherback-sea-turtle-giant",
    "description": "Description\nThe Leatherback Sea Turtle Giant watch gets it's name from the design of the watch, the classic Luminox case with the proteced crown balanced by an opposite outcropping, resembles the shap",
    "longDescription": "Description\nThe Leatherback Sea Turtle Giant watch gets it's name from the design of the watch, the classic Luminox case with the proteced crown balanced by an opposite outcropping, resembles the shape of a turtle. The 44mm case is made of durable and lightweight signature CARBONOX™ and is water resistance up to 100 meters. The classic Luminox black dial with white numerals and hands features a striking blue outer dial ring for sporty design. As with every Luminox, it is equipped with the proven Luminox Light Technology lighting system, providing at-a-glance visibility for up to 25 years.\n\nMore Details\n\n\nOrigin: Swiss Made\n\nAlways Visible: Constant glow for up to 25 years\n\nSize of case (diameter): 44 mm\n\nFunction: Time Date\n\nWater resistance (meters, feet, ATM): 100 / 330 / 10\n\nMovement: Swiss Quartz\n\nCase material: CARBONOX™\n\nBezel: CARBONOX™ uni-directional rotating, superluminova at the 12h\n\nCase back: CARBONOX™ screw on\n\nCrystal glass material: Hardened mineral crystal\n\nCrown: Double security gasket, crown protected\n\nStrap / bracelet: Silicone rubber Lug width: 22 mm\n\nCase height:12 mm\n\nWeight: 40 g",
    "price": 475,
    "images": [
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.0324-S90-1080px-_2022.jpg?v=1677866601",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.0324-NVS-1080px-_2022.jpg?v=1677866487",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.0324-C80-1080px-_2022.jpg?v=1677866487",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.0324-DET1-1080px-_2022.jpg?v=1677866483",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.0324-CBS-1080px-_2022.jpg?v=1677866483",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.0324-DET2-1080px-_2022.jpg?v=1677866483",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.0324-UVS1-1080px-_2022.jpg?v=1677866483",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.0324-SIS-V1-1080px-_2022.jpg?v=1677866483",
      "https://cdn.shopify.com/s/files/1/2423/1151/products/XS.0324-SIS-1080px-_2022.jpg?v=1677866483"
    ],
    "category": "Watches",
    "categorySlug": "watches",
    "tags": [
      "Case CARBONOX™",
      "Color Black",
      "Color Blue",
      "Hardened mineral crystal",
      "Leatherback SEA Turtle Collection",
      "Movement Quartz",
      "NotBlackFriday",
      "Series SEA",
      "Size 44 mm",
      "Style Outdoor Watches",
      "Super-LumiNova",
      "Water Resistant 100 m"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "leatherback-sea-turtle-giant-v1",
        "title": "One Size",
        "price": 475,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "mil-spec-46-mm-military-dive-watch-3355",
    "title": "MIL-SPEC, 46 mm, Military Dive Watch",
    "slug": "mil-spec-46-mm-military-dive-watch-3355",
    "description": "MIL-SPEC, 46 mm, Military Dive Watch",
    "longDescription": "MIL-SPEC, 46 mm, Military Dive Watch",
    "price": 995,
    "images": [
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.3355.SET-S90-1080px-_2025.jpg?v=1773136120",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.3355.SET-NVS-1080px-_2025.jpg?v=1773136092",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.3355.SET-DTS2-1080px-_2025.jpg?v=1773136074",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.3355.SET-SIS-1080px-_2025.jpg?v=1773136151",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.3355.SET-CBS-1080px-_2025.jpg?v=1773136060",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.3355.SET-C80-1080px-_2025.jpg?v=1773136046",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XL.3355.SET-UVS-1080px-_2025.jpg?v=1773136033"
    ],
    "category": "Watches",
    "categorySlug": "watches",
    "tags": [
      "Best Seller",
      "Color Blue",
      "Military Watches",
      "New",
      "Outdoor Watches",
      "Series LAND",
      "Size 46 mm"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "mil-spec-46-mm-military-dive-watch-3355-v1",
        "title": "One Size",
        "price": 995,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "leatherback-sea-turtle-giant-44mm-outdoor-watch-sand",
    "title": "Leatherback Sea Turtle Giant, 44mm, Outdoor Watch, Sand Turtle",
    "slug": "leatherback-sea-turtle-giant-44mm-outdoor-watch-sand",
    "description": "Leatherback Sea Turtle Giant, 44mm, Outdoor Watch, Sand Turtle",
    "longDescription": "Leatherback Sea Turtle Giant, 44mm, Outdoor Watch, Sand Turtle",
    "price": 475,
    "images": [
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0326-S90-1080px-_2025_e255718f-a335-40d1-951e-158be18dbd55.jpg?v=1773077080",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0326-NVS-1080px-_2025_c5c05cac-5275-4e6d-8fb8-eb24e23fbbbb.jpg?v=1773077066",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0326-DTS-1080px-_2025_e05be91c-e45e-4e36-a3c1-198919bab3b1.jpg?v=1773077052",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0326-SIS-1080px-_2025_e0522250-559b-45a8-97cd-fc1ca7681d8a.jpg?v=1773077034",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0326-CBS-1080px-_2025_b798ae31-b5f3-4f6c-8df8-b9583aa2329c.jpg?v=1773077020",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0326-C80-1080px-_2025_f2003577-9c20-4be2-8aea-9034fa153255.jpg?v=1773077007",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/FPX.2201.70Q.K-STS-1080px-_2025_2bf1cf4d-52df-4a0c-a951-677fd22114b7.jpg?v=1773076994",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0326-UVS-1080px-_2025_fbb9b029-ec1a-4500-bb4b-b34b2f7f3128.jpg?v=1773076973",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/A.XS.0326.WS1.jpg?v=1773076959",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0326-Wrist1.jpg?v=1773076946",
      "https://cdn.shopify.com/s/files/1/2423/1151/files/XS.0326-Wrist3.jpg?v=1773076932"
    ],
    "category": "Watches",
    "categorySlug": "watches",
    "tags": [
      "Best Seller",
      "Leatherback SEA Turtle Collection",
      "Movement Quartz",
      "New",
      "Outdoor Watches",
      "Series SEA",
      "Size 44 mm"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "leatherback-sea-turtle-giant-44mm-outdoor-watch-sand-v1",
        "title": "One Size",
        "price": 475,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "htc-belt-black-leather-w-silver-studs-turquoise-stones-sn32-tq-0-75",
    "title": "HTC Belt Black Leather w/ Silver Studs & Turquoise Stones (SN32 TQ 0.75)",
    "slug": "htc-belt-black-leather-w-silver-studs-turquoise-stones-sn32-tq-0-75",
    "description": "Founded in the early '90s by vintage clothing expert Zip Stevenson, Hollywood Trading Company (HTC) draws inspiration from classic 1950's West Coast style, delivering hand-crafted leather belts and ac",
    "longDescription": "Founded in the early '90s by vintage clothing expert Zip Stevenson, Hollywood Trading Company (HTC) draws inspiration from classic 1950's West Coast style, delivering hand-crafted leather belts and accessories that exude authenticity and character.\nHandmade in Los Angeles, this is the narrowest belt we’re currently stocking from Hollywood Trading Company. Measuring just 0.625 inches wide, it’s crafted from high-quality cowhide leather and showcases HTC’s signature vintage style. The belt features silver studs throughout, paired with turquoise stones, while it is complete with a nickel-plated buckle and D-ring. \n\n0.625\" width\nCowhide leather\nSilver studs\nTurquoise stones\nNickel plated buckle &amp; D-ring\nHandmade in LA\n\nAll HTC belts measure their tagged size from where the leather meets the buckle to the centre hole. For example, a size 34 measures 34 inches from the buckle to the centre hole. As a general rule, pick a size two inches bigger than your usual waist size. If your jeans are usually tagged 32 for instance, you'll want a size 34 belt.",
    "price": 3500,
    "images": [
      "https://cdn.shopify.com/s/files/1/2549/6314/files/HTC-Belt-Black-Leather-w-Silver-Studs-Turquoise-Stones-SN32-TQ-0_75-Belt-Clutch-Cafe-London.jpg?v=1753452027",
      "https://cdn.shopify.com/s/files/1/2549/6314/files/HTC-Belt-Black-Leather-w-Silver-Studs-Turquoise-Stones-SN32-TQ-0_75-Belt-Clutch-Cafe-London-2.jpg?v=1753452030",
      "https://cdn.shopify.com/s/files/1/2549/6314/files/HTC-Belt-Black-Leather-w-Silver-Studs-Turquoise-Stones-SN32-TQ-0_75-Belt-Clutch-Cafe-London-3.jpg?v=1753452032"
    ],
    "category": "Earrings & Studs",
    "categorySlug": "earrings",
    "tags": [
      "HTC size guide",
      "WLM15"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "htc-belt-black-leather-w-silver-studs-turquoise-stones-sn32-tq-0-75-v1",
        "title": "32",
        "price": 3500,
        "available": false
      },
      {
        "id": "htc-belt-black-leather-w-silver-studs-turquoise-stones-sn32-tq-0-75-v2",
        "title": "34",
        "price": 3500,
        "available": false
      },
      {
        "id": "htc-belt-black-leather-w-silver-studs-turquoise-stones-sn32-tq-0-75-v3",
        "title": "36",
        "price": 3500,
        "available": false
      },
      {
        "id": "htc-belt-black-leather-w-silver-studs-turquoise-stones-sn32-tq-0-75-v4",
        "title": "38",
        "price": 3500,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "vintage-works-dh5738-ch-1-chasin-belt-black",
    "title": "Vintage Works DH5738 CH-1 Chasin' Belt Black",
    "slug": "vintage-works-dh5738-ch-1-chasin-belt-black",
    "description": "Vintage Works have been committed to producing “Made in Japan” leather belts for over 20 years. The brand originally began with the aim of creating belts that you might be able to find overseas using",
    "longDescription": "Vintage Works have been committed to producing “Made in Japan” leather belts for over 20 years. The brand originally began with the aim of creating belts that you might be able to find overseas using Japanese manufacturing techniques.\nThe DH5738-CH1 Belt from Tokyo based Vintage Works is inspired by vintage style leather Western Belts. Cut in Japan from a subtle cowhide leather that has been treated in a way that will allow the natural undertones of the leather to come through over time with wear, often referred to as Tea Core. This belt features brass with coat silver conchos throughout while the buckle and tip are brass with coated silver to give a more vintage like appearance. \n\n100% cowhide leather\nBuckle and tip are brass coated with silver\nTea core leather\nBrass coated silver conchos\nWestern style\n25mm width\nMade in Japan",
    "price": 2450,
    "images": [
      "https://cdn.shopify.com/s/files/1/2549/6314/files/Vintage-Works-DH5738-CH-1-Chasin-Belt-Black-Belt-Clutch-Cafe-London.jpg?v=1695306448",
      "https://cdn.shopify.com/s/files/1/2549/6314/files/Vintage-Works-DH5738-CH-1-Chasin-Belt-Black-Belt-Clutch-Cafe-London-2.jpg?v=1695306452",
      "https://cdn.shopify.com/s/files/1/2549/6314/files/Vintage-Works-DH5738-CH-1-Chasin-Belt-Black-Belt-Clutch-Cafe-London-3.jpg?v=1695306456",
      "https://cdn.shopify.com/s/files/1/2549/6314/files/Vintage-Works-DH5738-CH-1-Chasin-Belt-Black-Belt-Clutch-Cafe-London-4.jpg?v=1695306461",
      "https://cdn.shopify.com/s/files/1/2549/6314/files/Vintage-Works-DH5738-CH-1-Chasin-Belt-Black-Belt-Clutch-Cafe-London-5.jpg?v=1695306465"
    ],
    "category": "Accessories",
    "categorySlug": "accessories",
    "tags": [
      "EGG22",
      "gift",
      "New arrivals",
      "New Arrivals AW21",
      "Vintage Works DH5738 CH-1 Chasin' Belt Black",
      "WLM15"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "vintage-works-dh5738-ch-1-chasin-belt-black-v1",
        "title": "29",
        "price": 2450,
        "available": true
      },
      {
        "id": "vintage-works-dh5738-ch-1-chasin-belt-black-v2",
        "title": "31",
        "price": 2450,
        "available": true
      },
      {
        "id": "vintage-works-dh5738-ch-1-chasin-belt-black-v3",
        "title": "33",
        "price": 2450,
        "available": true
      },
      {
        "id": "vintage-works-dh5738-ch-1-chasin-belt-black-v4",
        "title": "35",
        "price": 2450,
        "available": true
      },
      {
        "id": "vintage-works-dh5738-ch-1-chasin-belt-black-v5",
        "title": "37",
        "price": 2450,
        "available": true
      },
      {
        "id": "vintage-works-dh5738-ch-1-chasin-belt-black-v6",
        "title": "39",
        "price": 2450,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "vintage-works-dh5738-chasin-belt-black",
    "title": "Vintage Works DH5738 Chasin' Belt Black",
    "slug": "vintage-works-dh5738-chasin-belt-black",
    "description": "Vintage Works have been committed to producing “Made in Japan” leather belts for over 20 years. The brand originally began with the aim of creating belts that you might be able to find overseas using",
    "longDescription": "Vintage Works have been committed to producing “Made in Japan” leather belts for over 20 years. The brand originally began with the aim of creating belts that you might be able to find overseas using Japanese manufacturing techniques.\nThe DH5738 Belt from Tokyo based Vintage Works is inspired by vintage style leather Western Belts. Cut in Japan from a subtle cowhide leather that has been treated in a way that will allow the natural undertones of the leather to come through over time with wear, often referred to as Tea Core. The buckle and tip are brass with coated silver to give a more vintage like appearance. \n\n100% cowhide leather\nBuckle and tip are brass coated with silver\nTea core leather\nWestern style\n25mm width\nMade in Japan",
    "price": 1850,
    "images": [
      "https://cdn.shopify.com/s/files/1/2549/6314/products/Vintage-Works-DH5738-Chasin-Belt-Black-Belt-Clutch-Cafe-London.jpg?v=1639405066",
      "https://cdn.shopify.com/s/files/1/2549/6314/products/Vintage-Works-DH5738-Chasin-Belt-Black-Belt-Clutch-Cafe-London-2.jpg?v=1639405068",
      "https://cdn.shopify.com/s/files/1/2549/6314/products/Vintage-Works-DH5738-Chasin-Belt-Black-Belt-Clutch-Cafe-London-3.jpg?v=1639405069",
      "https://cdn.shopify.com/s/files/1/2549/6314/products/Vintage-Works-DH5738-Chasin-Belt-Black-Belt-Clutch-Cafe-London-4.jpg?v=1639405070",
      "https://cdn.shopify.com/s/files/1/2549/6314/products/Vintage-Works-DH5738-Chasin-Belt-Black-Belt-Clutch-Cafe-London-5.jpg?v=1639405071",
      "https://cdn.shopify.com/s/files/1/2549/6314/products/Vintage-Works-DH5738-Chasin-Belt-Black-Belt-Clutch-Cafe-London-6.jpg?v=1639405072",
      "https://cdn.shopify.com/s/files/1/2549/6314/products/Vintage-Works-DH5738-Chasin-Belt-Black-Belt-Clutch-Cafe-London-7.jpg?v=1639405073",
      "https://cdn.shopify.com/s/files/1/2549/6314/products/Vintage-Works-DH5738-Chasin-Belt-Black-Belt-Clutch-Cafe-London-8.jpg?v=1639405075",
      "https://cdn.shopify.com/s/files/1/2549/6314/products/Vintage-Works-DH5738-Chasin-Belt-Black-Belt-Clutch-Cafe-London-9.jpg?v=1639405076",
      "https://cdn.shopify.com/s/files/1/2549/6314/products/Vintage-Works-DH5738-Chasin-Belt-Black-Belt-Clutch-Cafe-London-10.jpg?v=1639405077",
      "https://cdn.shopify.com/s/files/1/2549/6314/products/Vintage-Works-DH5738-Chasin-Belt-Black-Belt-Clutch-Cafe-London-11.jpg?v=1639405078"
    ],
    "category": "Accessories",
    "categorySlug": "accessories",
    "tags": [
      "EGG22",
      "gift",
      "New arrivals",
      "New Arrivals AW21",
      "WLM15"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "vintage-works-dh5738-chasin-belt-black-v1",
        "title": "29",
        "price": 1850,
        "available": true
      },
      {
        "id": "vintage-works-dh5738-chasin-belt-black-v2",
        "title": "31",
        "price": 1850,
        "available": true
      },
      {
        "id": "vintage-works-dh5738-chasin-belt-black-v3",
        "title": "33",
        "price": 1850,
        "available": true
      },
      {
        "id": "vintage-works-dh5738-chasin-belt-black-v4",
        "title": "35",
        "price": 1850,
        "available": true
      },
      {
        "id": "vintage-works-dh5738-chasin-belt-black-v5",
        "title": "37",
        "price": 1850,
        "available": true
      },
      {
        "id": "vintage-works-dh5738-chasin-belt-black-v6",
        "title": "39",
        "price": 1850,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "vintage-works-dh5744-one-size-fits-all-leather-western-belt",
    "title": "Vintage Works DH5744 One Size Fits All Leather Western Belt V.Black",
    "slug": "vintage-works-dh5744-one-size-fits-all-leather-western-belt",
    "description": "Vintage Works have been committed to producing “Made in Japan” leather belts for over 20 years. The brand originally began with the aim of creating belts that you might be able to find overseas using",
    "longDescription": "Vintage Works have been committed to producing “Made in Japan” leather belts for over 20 years. The brand originally began with the aim of creating belts that you might be able to find overseas using Japanese manufacturing techniques.\nThe DH5744 Belt from Tokyo based Vintage Works is inspired by vintage style leather Western Belts. Cut in Japan from chromexcel leather that has been treated in a way that will allow the natural undertones of the leather to come through over time with wear, often referred to as Tea Core. Designed as a one-size-fits-all accessory, it measures 130 cm in total length and is designed to be worn with the belt hanging down once buckled in.\n\n100% cowhide leather\nChromexcel\nBuckle and tip are brass coated with silver\n\n\nFree Size (17 holes / up to 37 inches)\n\nBelt Width: Approx. 23mm \nThickness: Approx. 5-5.5mm\nWestern style\n\nMade in Japan",
    "price": 1600,
    "images": [
      "https://cdn.shopify.com/s/files/1/2549/6314/files/Vintage-Works-DH5744-One-Size-Fits-All-Leather-Western-Belt-V_Black-Belt-Clutch-Cafe-London.jpg?v=1783693066",
      "https://cdn.shopify.com/s/files/1/2549/6314/files/Vintage-Works-DH5744-One-Size-Fits-All-Leather-Western-Belt-V_Black-Belt-Clutch-Cafe-London-2.jpg?v=1783693066",
      "https://cdn.shopify.com/s/files/1/2549/6314/files/Vintage-Works-DH5744-One-Size-Fits-All-Leather-Western-Belt-V_Black-Belt-Clutch-Cafe-London-3.jpg?v=1783693068",
      "https://cdn.shopify.com/s/files/1/2549/6314/files/Vintage-Works-DH5744-One-Size-Fits-All-Leather-Western-Belt-V_Black-Belt-Clutch-Cafe-London-4.jpg?v=1783693068"
    ],
    "category": "Accessories",
    "categorySlug": "accessories",
    "tags": [],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "vintage-works-dh5744-one-size-fits-all-leather-western-belt-v1",
        "title": "One Size",
        "price": 1600,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "vins-v-sign-key-hook",
    "title": "Vin's V-Sign 'PARADISE' Key Hook",
    "slug": "vins-v-sign-key-hook",
    "description": "Based in Kamakura, a coastal town renowned for its surf culture and relaxed way of life, VIN'S was born from this unique lifestyle. Here, people walk to the beach when the waves are good, enjoy fishin",
    "longDescription": "Based in Kamakura, a coastal town renowned for its surf culture and relaxed way of life, VIN'S was born from this unique lifestyle. Here, people walk to the beach when the waves are good, enjoy fishing on calm days, and embrace a deep connection with nature every day.\nDesigned for versatility, this piece functions as both a key hook and a money clip. It can be attached to a belt, clipped onto your waistband, or used to keep your cash neatly organized, making it a practical everyday accessory.\nCrafted for a wide range of uses, it combines functionality with the signature laid-back style of Vin's.\n\n Material: Brass/Silver coating (brass)\n\n\nTotal length: Approx. 8cm\n\nTop length: Approx. 6.5cm\nMade in Japan",
    "price": 835,
    "images": [
      "https://cdn.shopify.com/s/files/1/2549/6314/products/Vins-V-Sign-PARADISE-Key-Hook-Key-Ring-Clutch-Cafe-London.jpg?v=1740677193",
      "https://cdn.shopify.com/s/files/1/2549/6314/products/Vins-V-Sign-PARADISE-Key-Hook-Key-Ring-Clutch-Cafe-London-2.jpg?v=1740677197",
      "https://cdn.shopify.com/s/files/1/2549/6314/products/Vins-V-Sign-PARADISE-Key-Hook-Key-Ring-Clutch-Cafe-London-3.jpg?v=1740677201"
    ],
    "category": "Accessories",
    "categorySlug": "accessories",
    "tags": [
      "BCB15",
      "EGG22",
      "key ring",
      "money clip",
      "WLM15"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "vins-v-sign-key-hook-v1",
        "title": "One Size",
        "price": 835,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "full-count-x-kaneko-optical-old-parisien-sunglasses-black-x-black",
    "title": "Full Count x Kaneko Optical 'Old Parisien' Sunglasses Black x Black",
    "slug": "full-count-x-kaneko-optical-old-parisien-sunglasses-black-x-black",
    "description": "Starting life out in 1958, Kaneko Optical manufacture frames under an integrated production system in its factories in the famous city of Sabae. A forward thinking manufacturer, Kaneko Optical are con",
    "longDescription": "Starting life out in 1958, Kaneko Optical manufacture frames under an integrated production system in its factories in the famous city of Sabae. A forward thinking manufacturer, Kaneko Optical are constantly challenging boundaries by pairing traditional materials and craftsmanship with the latest technologies.\nThe 'Old Parisien' Sunglasses made for Full Count by Kaneko Opitcal and are inspired by vintage French designs of 1940's/1950's. These glasses feature acetate frames throughout, tinted lenses and metal hinges to compliment the vintage design. \n\nAcetate frames\nMetal hinges\nBrown tinted lenses \nMetal hinges\nTotal width: 14cm / Lens height: 4.2cm / Lens width: 4.8cm\n\nMade in Sabae, Japan by Kaneko Optical for Full Count",
    "price": 3050,
    "images": [
      "https://cdn.shopify.com/s/files/1/2549/6314/files/Full-Count-x-Kaneko-Optical-Old-Parisien-Sunglasses-Black-x-Black-Sunglasses-Clutch-Cafe-London.jpg?v=1764869587",
      "https://cdn.shopify.com/s/files/1/2549/6314/files/Full-Count-x-Kaneko-Optical-Old-Parisien-Sunglasses-Black-x-Black-Sunglasses-Clutch-Cafe-London-2.jpg?v=1764869590",
      "https://cdn.shopify.com/s/files/1/2549/6314/files/Full-Count-x-Kaneko-Optical-Old-Parisien-Sunglasses-Black-x-Black-Sunglasses-Clutch-Cafe-London-3.jpg?v=1764869593",
      "https://cdn.shopify.com/s/files/1/2549/6314/files/Full-Count-x-Kaneko-Optical-Old-Parisien-Sunglasses-Black-x-Black-Sunglasses-Clutch-Cafe-London-4.jpg?v=1764869597",
      "https://cdn.shopify.com/s/files/1/2549/6314/files/Full-Count-x-Kaneko-Optical-Old-Parisien-Sunglasses-Black-x-Black-Sunglasses-Clutch-Cafe-London-5.jpg?v=1764869600",
      "https://cdn.shopify.com/s/files/1/2549/6314/files/Full-Count-x-Kaneko-Optical-Old-Parisien-Sunglasses-Black-x-Black-Sunglasses-Clutch-Cafe-London-6.jpg?v=1764869603"
    ],
    "category": "Accessories",
    "categorySlug": "accessories",
    "tags": [
      "WLM15"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "full-count-x-kaneko-optical-old-parisien-sunglasses-black-x-black-v1",
        "title": "One Size",
        "price": 3050,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "allevol-narrow-belt-light-havana-x-brass",
    "title": "Allevol Narrow Belt Light Havana x Brass",
    "slug": "allevol-narrow-belt-light-havana-x-brass",
    "description": "The Allevol Narrow Belt is a classic utilitarian piece, built to last and improve with age. The belt features a matching leather keep, nickel hardware and has been cut from English bridle leather.\nCo",
    "longDescription": "The Allevol Narrow Belt is a classic utilitarian piece, built to last and improve with age. The belt features a matching leather keep, nickel hardware and has been cut from English bridle leather.\nComing in a Havana colour-way, every piece of leather is inspected and brushed for blemishes, while every belt strap is cut by hand and every part of the belt making process is carried out in a small workshop. \n\nEnglish bridle leather\nHavana colour-way\nCut by hand\nBrass closure\n3/4\"\nMade in England",
    "price": 790,
    "images": [
      "https://cdn.shopify.com/s/files/1/2549/6314/products/Allevol-Narrow-Belt-Light-Havana-x-Brass-Belt-Clutch-Cafe-London.jpg?v=1677680503",
      "https://cdn.shopify.com/s/files/1/2549/6314/products/Allevol-Narrow-Belt-Light-Havana-x-Brass-Belt-Clutch-Cafe-London-2.jpg?v=1677679293"
    ],
    "category": "Accessories",
    "categorySlug": "accessories",
    "tags": [],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "allevol-narrow-belt-light-havana-x-brass-v1",
        "title": "30",
        "price": 790,
        "available": true
      },
      {
        "id": "allevol-narrow-belt-light-havana-x-brass-v2",
        "title": "32",
        "price": 790,
        "available": true
      },
      {
        "id": "allevol-narrow-belt-light-havana-x-brass-v3",
        "title": "34",
        "price": 790,
        "available": true
      },
      {
        "id": "allevol-narrow-belt-light-havana-x-brass-v4",
        "title": "36",
        "price": 790,
        "available": true
      },
      {
        "id": "allevol-narrow-belt-light-havana-x-brass-v5",
        "title": "38",
        "price": 790,
        "available": true
      },
      {
        "id": "allevol-narrow-belt-light-havana-x-brass-v6",
        "title": "28",
        "price": 790,
        "available": true
      },
      {
        "id": "allevol-narrow-belt-light-havana-x-brass-v7",
        "title": "40",
        "price": 790,
        "available": true
      },
      {
        "id": "allevol-narrow-belt-light-havana-x-brass-v8",
        "title": "42",
        "price": 790,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "attractions-garrison-belt-brown-x-brass",
    "title": "Attractions Garrison Belt Brown x Brass",
    "slug": "attractions-garrison-belt-brown-x-brass",
    "description": "Since its launch in the early 2000s, Attractions has earned a reputation for producing garments and accessories rooted in mid-20th-century Americana, with a strong focus on quality, historical accurac",
    "longDescription": "Since its launch in the early 2000s, Attractions has earned a reputation for producing garments and accessories rooted in mid-20th-century Americana, with a strong focus on quality, historical accuracy, and domestic Japanese manufacturing. \nBuilt for a lifetime of wear, this 40mm-wide garrison belt is inspired by vintage leather goods. A distinctive sand-cast octagon buckle adds subtle character, while the sturdy construction ensures lasting durability.\nCrafted in Japan from premium Bridle Leather produced by Wickett &amp; Craig, one of the few remaining long-established vegetable tanneries in the United States. Renowned for its rich finish, strength, and ability to develop a beautiful patina over time, this leather is carefully tanned using traditional methods.\nAvailable in two size ranges: 26-34 and 32-40. Select the size that best corresponds to your trouser waist size for the ideal fit.\n\nCowhide\n\nbridle leather from Wickett &amp; Craig\n40 mm\nSand cast octagon buckle\nAvailable in two size ranges\nMade in Japan",
    "price": 1650,
    "images": [
      "https://cdn.shopify.com/s/files/1/2549/6314/files/Attractions-Garrison-Belt-Brown-x-Brass-Belt-Clutch-Cafe-London.jpg?v=1781618620",
      "https://cdn.shopify.com/s/files/1/2549/6314/files/Attractions-Garrison-Belt-Brown-x-Brass-Belt-Clutch-Cafe-London-2.jpg?v=1781618623",
      "https://cdn.shopify.com/s/files/1/2549/6314/files/Attractions-Garrison-Belt-Brown-x-Brass-Belt-Clutch-Cafe-London-3.jpg?v=1781618626"
    ],
    "category": "Accessories",
    "categorySlug": "accessories",
    "tags": [
      "wlm15"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "attractions-garrison-belt-brown-x-brass-v1",
        "title": "#1 W26 - W34",
        "price": 1650,
        "available": true
      },
      {
        "id": "attractions-garrison-belt-brown-x-brass-v2",
        "title": "#2 W32 - W40",
        "price": 1650,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "attractions-garrison-belt-black-x-brass",
    "title": "Attractions Garrison Belt Black x Brass",
    "slug": "attractions-garrison-belt-black-x-brass",
    "description": "Since its launch in the early 2000s, Attractions has earned a reputation for producing garments and accessories rooted in mid-20th-century Americana, with a strong focus on quality, historical accurac",
    "longDescription": "Since its launch in the early 2000s, Attractions has earned a reputation for producing garments and accessories rooted in mid-20th-century Americana, with a strong focus on quality, historical accuracy, and domestic Japanese manufacturing. \nBuilt for a lifetime of wear, this 40mm-wide garrison belt is inspired by vintage leather goods. A distinctive sand-cast octagon buckle adds subtle character, while the sturdy construction ensures lasting durability.\nCrafted in Japan from premium Bridle Leather produced by Wickett &amp; Craig, one of the few remaining long-established vegetable tanneries in the United States. Renowned for its rich finish, strength, and ability to develop a beautiful patina over time, this leather is carefully tanned using traditional methods.\nAvailable in two size ranges: 26-34 and 32-40. Select the size that best corresponds to your trouser waist size for the ideal fit.\n\nCowhide\n\nbridle leather from Wickett &amp; Craig\n40 mm\nSand cast octagon buckle\nAvailable in two size ranges\nMade in Japan",
    "price": 1650,
    "images": [
      "https://cdn.shopify.com/s/files/1/2549/6314/files/Attractions-Garrison-Belt-Black-x-Brass-Belt-Clutch-Cafe-London.jpg?v=1781618611",
      "https://cdn.shopify.com/s/files/1/2549/6314/files/Attractions-Garrison-Belt-Black-x-Brass-Belt-Clutch-Cafe-London-2.jpg?v=1781618614",
      "https://cdn.shopify.com/s/files/1/2549/6314/files/Attractions-Garrison-Belt-Black-x-Brass-Belt-Clutch-Cafe-London-3.jpg?v=1781618617"
    ],
    "category": "Accessories",
    "categorySlug": "accessories",
    "tags": [
      "wlm15"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "attractions-garrison-belt-black-x-brass-v1",
        "title": "#1 W26 - W34",
        "price": 1650,
        "available": true
      },
      {
        "id": "attractions-garrison-belt-black-x-brass-v2",
        "title": "#2 W32 - W40",
        "price": 1650,
        "available": false
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "the-real-mccoys-trouser-uniform-belt-black",
    "title": "The Real McCoy's Trouser Uniform Belt Black",
    "slug": "the-real-mccoys-trouser-uniform-belt-black",
    "description": "Arguably the finest Americana reproduction brand from Japan, the Real McCoy's painstakingly recreate and update original garments for the modern day offering the best from the past, replicated to perf",
    "longDescription": "Arguably the finest Americana reproduction brand from Japan, the Real McCoy's painstakingly recreate and update original garments for the modern day offering the best from the past, replicated to perfection without compromise in Japan. \nThe Trouser Uniform Belt from The Real McCoy's is modelled on US Military issue nylon webbed belts used by U.S. Army personnel for non-field duty and field uniforms during the Vietnam War. The fabric is cut from 50/50 cotton &amp; nylon while the hardware is made in Japan and features the military style buckle.\n\n50% cotton / 50% nylon\nU.S. Army issue \nHardware Made in Japan\nM &amp; L sizes\nMA22017\nMade in Japan",
    "price": 560,
    "images": [
      "https://cdn.shopify.com/s/files/1/2549/6314/products/The-Real-McCoys-Trouser-Uniform-Belt-Black-Belt-Clutch-Cafe-London.jpg?v=1654611188",
      "https://cdn.shopify.com/s/files/1/2549/6314/products/The-Real-McCoys-Trouser-Uniform-Belt-Black-Belt-Clutch-Cafe-London-2.jpg?v=1654610797",
      "https://cdn.shopify.com/s/files/1/2549/6314/products/The-Real-McCoys-Trouser-Uniform-Belt-Black-Belt-Clutch-Cafe-London-3.jpg?v=1654611194"
    ],
    "category": "Accessories",
    "categorySlug": "accessories",
    "tags": [
      "MA22007",
      "The Real McCoy's",
      "The Real McCoy's Trouser Uniform Belt"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "the-real-mccoys-trouser-uniform-belt-black-v1",
        "title": "Medium",
        "price": 560,
        "available": true
      },
      {
        "id": "the-real-mccoys-trouser-uniform-belt-black-v2",
        "title": "Large",
        "price": 560,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "butterfly-diamond-tieblack",
    "title": "Italian Silk-Wool Diamond Tie",
    "slug": "butterfly-diamond-tieblack",
    "description": "Our hand-stitched and untipped ties are constructed in Italy. This one is made from a blend of silk and wool where the pattern has been partially jacquarded to give it a unique, layered texture. Wear",
    "longDescription": "Our hand-stitched and untipped ties are constructed in Italy. This one is made from a blend of silk and wool where the pattern has been partially jacquarded to give it a unique, layered texture. Wear one to dress up a shirt, pair it with a sport coat or jacket, or finish off a full suit. \n3 1/2\" Width\nSoft Interlining \nCurtain-Back Construction \nHand-stitched \nStyle AC155868",
    "price": 148,
    "images": [
      "https://cdn.shopify.com/s/files/1/0186/1574/files/AC155868_BLACK_1_R.jpg?v=1783609239"
    ],
    "category": "Accessories",
    "categorySlug": "accessories",
    "tags": [
      "All-Suiting",
      "Aug26Rollout",
      "BFCM Included",
      "BFCM Included Full Price",
      "Color: Black",
      "Fabrication: Wool",
      "full-price",
      "Location: Atlanta Distribution Center",
      "Location: Omni TSV",
      "Location: Todd Snyder 12 South Nashville",
      "Location: Todd Snyder Abbot Kinney",
      "Location: Todd Snyder Americana",
      "Location: Todd Snyder Armitage",
      "Location: Todd Snyder at Chestnut Hill",
      "Location: Todd Snyder at Easton Town Center",
      "Location: Todd Snyder at Fashion Island",
      "Location: Todd Snyder Bal Harbour",
      "Location: Todd Snyder Buckhead Village",
      "Location: Todd Snyder East Hampton",
      "Location: Todd Snyder Greenwich",
      "Location: Todd Snyder Hayes Valley",
      "Location: Todd Snyder Liquor Store",
      "Location: Todd Snyder Madison Park",
      "Location: Todd Snyder Marin Country Mart",
      "Location: Todd Snyder North Park",
      "Location: Todd Snyder Rockefeller",
      "Location: Todd Snyder Santana Row",
      "Location: Todd Snyder The Grove",
      "Location: Todd Snyder The Superette",
      "Location: Todd Snyder Upper East Side",
      "Location: Todd Snyder Williamsburg",
      "new",
      "new arrivals",
      "new_gdf",
      "omni-available",
      "omni-meta-inv",
      "promo_ok",
      "Style: Accessories",
      "Style: Ties",
      "Style: Ties & Pocket Squares",
      "Wear to Work"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "butterfly-diamond-tieblack-v1",
        "title": "O/S / Black / AC155868-001",
        "price": 148,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "large-paisley-tieolive",
    "title": "Italian Silk Exploded Paisley Tie",
    "slug": "large-paisley-tieolive",
    "description": "Our hand-stitched and untipped ties are constructed in Italy. This one is made from silk, in a scaled-up paisley that’s just the right amount of whimsical. Wear one to dress up a shirt, pair it with a",
    "longDescription": "Our hand-stitched and untipped ties are constructed in Italy. This one is made from silk, in a scaled-up paisley that’s just the right amount of whimsical. Wear one to dress up a shirt, pair it with a sport coat or jacket, or finish off a full suit. \n3 1/2\" Width\nSoft Interlining \nCurtain-Back Construction \nHand-stitched \nStyle AC155870",
    "price": 148,
    "images": [
      "https://cdn.shopify.com/s/files/1/0186/1574/files/AC155870_OLIVE_1_R.jpg?v=1783609280"
    ],
    "category": "Accessories",
    "categorySlug": "accessories",
    "tags": [
      "All-Suiting",
      "Aug26Rollout",
      "BFCM Included",
      "BFCM Included Full Price",
      "Color: Green",
      "Fabrication: Silk",
      "full-price",
      "Location: Atlanta Distribution Center",
      "Location: Omni TSV",
      "Location: Todd Snyder 12 South Nashville",
      "Location: Todd Snyder Abbot Kinney",
      "Location: Todd Snyder Americana",
      "Location: Todd Snyder Armitage",
      "Location: Todd Snyder at Chestnut Hill",
      "Location: Todd Snyder at Easton Town Center",
      "Location: Todd Snyder at Fashion Island",
      "Location: Todd Snyder Bal Harbour",
      "Location: Todd Snyder Buckhead Village",
      "Location: Todd Snyder East Hampton",
      "Location: Todd Snyder Greenwich",
      "Location: Todd Snyder Hayes Valley",
      "Location: Todd Snyder Liquor Store",
      "Location: Todd Snyder Madison Park",
      "Location: Todd Snyder Marin Country Mart",
      "Location: Todd Snyder North Park",
      "Location: Todd Snyder Rockefeller",
      "Location: Todd Snyder Santana Row",
      "Location: Todd Snyder The Grove",
      "Location: Todd Snyder The Superette",
      "Location: Todd Snyder Upper East Side",
      "Location: Todd Snyder Williamsburg",
      "new",
      "new arrivals",
      "new_gdf",
      "omni-available",
      "omni-meta-inv",
      "promo_ok",
      "Style: Accessories",
      "Style: Ties",
      "Style: Ties & Pocket Squares",
      "Wear to Work"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "large-paisley-tieolive-v1",
        "title": "O/S / Olive / AC155870-301",
        "price": 148,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "regimental-stripe-tienavy",
    "title": "Italian Wool Regimental Stripe Tie",
    "slug": "regimental-stripe-tienavy",
    "description": "Our hand-stitched and untipped ties are constructed in Italy. This one is made from basketweave wool in reference to British military stripes. Wear one to dress up a shirt, pair it with a sport coat o",
    "longDescription": "Our hand-stitched and untipped ties are constructed in Italy. This one is made from basketweave wool in reference to British military stripes. Wear one to dress up a shirt, pair it with a sport coat or jacket, or finish off a full suit. \n3 1/2\" Width\nSoft Interlining \nCurtain-Back Construction \nHand-stitched \nStyle AC155663",
    "price": 148,
    "images": [
      "https://cdn.shopify.com/s/files/1/0186/1574/files/AC155663_NAVY_1_R.jpg?v=1783609292",
      "https://cdn.shopify.com/s/files/1/0186/1574/files/AUG26_BL254290_CARAMEL_037_D1_R.jpg?v=1783604538",
      "https://cdn.shopify.com/s/files/1/0186/1574/files/AUG26_SH2075086_BLUE_028_M2_R.jpg?v=1783604716"
    ],
    "category": "Accessories",
    "categorySlug": "accessories",
    "tags": [
      "All-Suiting",
      "Aug26Rollout",
      "BFCM Included",
      "BFCM Included Full Price",
      "Color: Blue",
      "Fabrication: Wool",
      "full-price",
      "Location: Atlanta Distribution Center",
      "Location: Omni TSV",
      "Location: Todd Snyder 12 South Nashville",
      "Location: Todd Snyder Abbot Kinney",
      "Location: Todd Snyder Americana",
      "Location: Todd Snyder Armitage",
      "Location: Todd Snyder at Chestnut Hill",
      "Location: Todd Snyder at Easton Town Center",
      "Location: Todd Snyder at Fashion Island",
      "Location: Todd Snyder Bal Harbour",
      "Location: Todd Snyder Buckhead Village",
      "Location: Todd Snyder East Hampton",
      "Location: Todd Snyder Greenwich",
      "Location: Todd Snyder Hayes Valley",
      "Location: Todd Snyder Liquor Store",
      "Location: Todd Snyder Madison Park",
      "Location: Todd Snyder Marin Country Mart",
      "Location: Todd Snyder North Park",
      "Location: Todd Snyder Rockefeller",
      "Location: Todd Snyder Santana Row",
      "Location: Todd Snyder The Grove",
      "Location: Todd Snyder The Superette",
      "Location: Todd Snyder Upper East Side",
      "Location: Todd Snyder Williamsburg",
      "new",
      "new arrivals",
      "new_gdf",
      "omni-available",
      "omni-meta-inv",
      "promo_ok",
      "Style: Accessories",
      "Style: Ties",
      "Style: Ties & Pocket Squares",
      "Wear to Work"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "regimental-stripe-tienavy-v1",
        "title": "O/S / Navy / AC155663-057",
        "price": 148,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "textured-stripe-tietaupe",
    "title": "Italian Silk Stripe Tie",
    "slug": "textured-stripe-tietaupe",
    "description": "Our hand-stitched and untipped ties are constructed in Italy. This one is made from silk, in a textured stripe that you can wear with anything. Wear one to dress up a shirt, pair it with a sport coat",
    "longDescription": "Our hand-stitched and untipped ties are constructed in Italy. This one is made from silk, in a textured stripe that you can wear with anything. Wear one to dress up a shirt, pair it with a sport coat or jacket, or finish off a full suit. \n3 1/2\" Width\nSoft Interlining \nCurtain-Back Construction \nHand-stitched \nStyle AC155575",
    "price": 148,
    "images": [
      "https://cdn.shopify.com/s/files/1/0186/1574/files/AC155575_TAUPE_1_R.jpg?v=1783609343"
    ],
    "category": "Accessories",
    "categorySlug": "accessories",
    "tags": [
      "All-Suiting",
      "Aug26Rollout",
      "BFCM Included",
      "BFCM Included Full Price",
      "Color: Brown",
      "Fabrication: Silk",
      "full-price",
      "Location: Atlanta Distribution Center",
      "Location: Omni TSV",
      "Location: Todd Snyder 12 South Nashville",
      "Location: Todd Snyder Abbot Kinney",
      "Location: Todd Snyder Americana",
      "Location: Todd Snyder Armitage",
      "Location: Todd Snyder at Chestnut Hill",
      "Location: Todd Snyder at Easton Town Center",
      "Location: Todd Snyder at Fashion Island",
      "Location: Todd Snyder Bal Harbour",
      "Location: Todd Snyder Buckhead Village",
      "Location: Todd Snyder East Hampton",
      "Location: Todd Snyder Greenwich",
      "Location: Todd Snyder Hayes Valley",
      "Location: Todd Snyder Liquor Store",
      "Location: Todd Snyder Madison Park",
      "Location: Todd Snyder Marin Country Mart",
      "Location: Todd Snyder North Park",
      "Location: Todd Snyder Rockefeller",
      "Location: Todd Snyder Santana Row",
      "Location: Todd Snyder The Grove",
      "Location: Todd Snyder The Superette",
      "Location: Todd Snyder Upper East Side",
      "Location: Todd Snyder Williamsburg",
      "new",
      "new arrivals",
      "new_gdf",
      "omni-available",
      "omni-meta-inv",
      "promo_ok",
      "Style: Accessories",
      "Style: Ties",
      "Style: Ties & Pocket Squares",
      "Wear to Work"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "textured-stripe-tietaupe-v1",
        "title": "O/S / Taupe / AC155575-212",
        "price": 148,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "ts-x-moscot-wythe-sunglasses-tsny-brown-brownbrown",
    "title": "Todd Snyder X Moscot Wythe Sunglasses",
    "slug": "ts-x-moscot-wythe-sunglasses-tsny-brown-brownbrown",
    "description": "This exclusive re-imagining of Moscot’s iconic Zilch sunglass (aka Todd’s go-to style) is inspired by the exaggerated proportions of our relaxed Wythe Suit. Crafted from a premium Italian acetate, the",
    "longDescription": "This exclusive re-imagining of Moscot’s iconic Zilch sunglass (aka Todd’s go-to style) is inspired by the exaggerated proportions of our relaxed Wythe Suit. Crafted from a premium Italian acetate, they have a thicker frame for a mid-century look. In developing it, Todd worked directly with Zach Moscot, the fifth generation to run the business from the legendary Moscot family. Each pair includes a custom chamois cleaning cloth, with a map depicting the Todd Snyder and Moscot store locations in NYC.\n\nExclusive to Todd Snyder\nKeyhole Nose Bridge\nFive-Barrel Hinge\nCustom Chamois Cleaning Cloth\nItalian Acetate Frame, Nose Pads, and Tips\nCustom Made Tint™  Lenses w/ Anti-Reflective Coating\nStyle CB-TSNY1-S50240263-53",
    "price": 420,
    "images": [
      "https://cdn.shopify.com/s/files/1/0186/1574/files/CB-TSNY1-S50240263-53_BROWN_1_R.jpg?v=1776951377",
      "https://cdn.shopify.com/s/files/1/0186/1574/files/MOSCOT_020_R_resized.jpg?v=1783371721",
      "https://cdn.shopify.com/s/files/1/0186/1574/files/CB-TSNY1-S50240263-53_BROWN_2_R.jpg?v=1776951377",
      "https://cdn.shopify.com/s/files/1/0186/1574/files/CB-TSNY1-S50240263-53_BROWN_3_R.jpg?v=1776951377",
      "https://cdn.shopify.com/s/files/1/0186/1574/files/OH_MON_SPORTCase_Black_Closed_OUT_1__R_eeb2a6fa-bc59-4769-90f7-9a9e1e3f9fc3.jpg?v=1777557176"
    ],
    "category": "Accessories",
    "categorySlug": "accessories",
    "tags": [
      "Color: Brown",
      "full-price",
      "Jul26Rollout",
      "Location: Atlanta Distribution Center",
      "Location: Omni TSV",
      "Location: Todd Snyder 12 South Nashville",
      "Location: Todd Snyder Abbot Kinney",
      "Location: Todd Snyder Americana",
      "Location: Todd Snyder Armitage",
      "Location: Todd Snyder at Chestnut Hill",
      "Location: Todd Snyder at Easton Town Center",
      "Location: Todd Snyder at Fashion Island",
      "Location: Todd Snyder Bal Harbour",
      "Location: Todd Snyder Buckhead Village",
      "Location: Todd Snyder East Hampton",
      "Location: Todd Snyder Greenwich",
      "Location: Todd Snyder Hayes Valley",
      "Location: Todd Snyder Liquor Store",
      "Location: Todd Snyder Madison Park",
      "Location: Todd Snyder Marin Country Mart",
      "Location: Todd Snyder North Park",
      "Location: Todd Snyder Rockefeller",
      "Location: Todd Snyder Santana Row",
      "Location: Todd Snyder The Grove",
      "Location: Todd Snyder The Superette",
      "Location: Todd Snyder Upper East Side",
      "Location: Todd Snyder Williamsburg",
      "moscot-wythe",
      "new",
      "new arrivals",
      "new_gdf",
      "omni-available",
      "omni-meta-inv",
      "promo_excluded",
      "Style: Accessories",
      "Style: Acetate Sunglasses",
      "Style: Eyewear",
      "Style: Sunglasses",
      "third party",
      "TS Exclusive",
      "Vacation Shop"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "ts-x-moscot-wythe-sunglasses-tsny-brown-brownbrown-v1",
        "title": "O/S / Espresso / CB-TSNY1-S50240263-53-214",
        "price": 420,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "ts-x-moscot-wythe-sunglasses-black-blueblack",
    "title": "Todd Snyder X Moscot Wythe Sunglasses",
    "slug": "ts-x-moscot-wythe-sunglasses-black-blueblack",
    "description": "This exclusive re-imagining of Moscot’s iconic Zilch sunglass (aka Todd’s go-to style) is inspired by the exaggerated proportions of our relaxed Wythe Suit. Crafted from a premium Italian acetate, the",
    "longDescription": "This exclusive re-imagining of Moscot’s iconic Zilch sunglass (aka Todd’s go-to style) is inspired by the exaggerated proportions of our relaxed Wythe Suit. Crafted from a premium Italian acetate, they have a thicker frame for a mid-century look. In developing it, Todd worked directly with Zach Moscot, the fifth generation to run the business from the legendary Moscot family. Each pair includes a custom chamois cleaning cloth, with a map depicting the Todd Snyder and Moscot store locations in NYC.\n\nExclusive to Todd Snyder\nKeyhole Nose Bridge\nFive-Barrel Hinge\nCustom Chamois Cleaning Cloth\nItalian Acetate Frame, Nose Pads, and Tips\nCustom Made Tint™  Lenses w/ Anti-Reflective Coating\nStyle CB-TSNY1-S50240200-TD",
    "price": 420,
    "images": [
      "https://cdn.shopify.com/s/files/1/0186/1574/files/CB-TSNY1-S50240200-TD_BLACK_1_R.jpg?v=1776951078",
      "https://cdn.shopify.com/s/files/1/0186/1574/files/CB-TSNY1-S50240200-TD_BLACK_2_R.jpg?v=1776951077",
      "https://cdn.shopify.com/s/files/1/0186/1574/files/CB-TSNY1-S50240200-TD_BLACK_3_R.jpg?v=1776951077",
      "https://cdn.shopify.com/s/files/1/0186/1574/files/OH_MON_SPORTCase_Black_Closed_OUT_1__R_22427045-9aa1-4b03-9ea1-676baea23a10.jpg?v=1777557216"
    ],
    "category": "Accessories",
    "categorySlug": "accessories",
    "tags": [
      "Color: Black",
      "full-price",
      "Jul26Rollout",
      "Location: Atlanta Distribution Center",
      "Location: Omni TSV",
      "Location: Todd Snyder 12 South Nashville",
      "Location: Todd Snyder Abbot Kinney",
      "Location: Todd Snyder Americana",
      "Location: Todd Snyder Armitage",
      "Location: Todd Snyder at Chestnut Hill",
      "Location: Todd Snyder at Easton Town Center",
      "Location: Todd Snyder at Fashion Island",
      "Location: Todd Snyder Bal Harbour",
      "Location: Todd Snyder Buckhead Village",
      "Location: Todd Snyder East Hampton",
      "Location: Todd Snyder Greenwich",
      "Location: Todd Snyder Hayes Valley",
      "Location: Todd Snyder Liquor Store",
      "Location: Todd Snyder Madison Park",
      "Location: Todd Snyder Marin Country Mart",
      "Location: Todd Snyder North Park",
      "Location: Todd Snyder Rockefeller",
      "Location: Todd Snyder Santana Row",
      "Location: Todd Snyder The Grove",
      "Location: Todd Snyder The Superette",
      "Location: Todd Snyder Upper East Side",
      "Location: Todd Snyder Williamsburg",
      "moscot-wythe",
      "new",
      "new arrivals",
      "new_gdf",
      "omni-available",
      "omni-meta-inv",
      "promo_excluded",
      "Style: Accessories",
      "Style: Acetate Sunglasses",
      "Style: Eyewear",
      "Style: Sunglasses",
      "third party",
      "TS Exclusive",
      "Vacation Shop"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "ts-x-moscot-wythe-sunglasses-black-blueblack-v1",
        "title": "O/S / Midnight / CB-TSNY1-S50240200-TD-001",
        "price": 420,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "ts-x-moscot-wythe-sunglasses-blonde-forestblonde",
    "title": "Todd Snyder X Moscot Wythe Sunglasses",
    "slug": "ts-x-moscot-wythe-sunglasses-blonde-forestblonde",
    "description": "This exclusive re-imagining of Moscot’s iconic Zilch sunglass (aka Todd’s go-to style) is inspired by the exaggerated proportions of our relaxed Wythe Suit. Crafted from a premium Italian acetate, the",
    "longDescription": "This exclusive re-imagining of Moscot’s iconic Zilch sunglass (aka Todd’s go-to style) is inspired by the exaggerated proportions of our relaxed Wythe Suit. Crafted from a premium Italian acetate, they have a thicker frame for a mid-century look. In developing it, Todd worked directly with Zach Moscot, the fifth generation to run the business from the legendary Moscot family. Each pair includes a custom chamois cleaning cloth, with a map depicting the Todd Snyder and Moscot store locations in NYC.\n\nExclusive to Todd Snyder\nKeyhole Nose Bridge\nFive-Barrel Hinge\nCustom Chamois Cleaning Cloth\nItalian Acetate Frame, Nose Pads, and Tips\nCustom Made Tint™  Lenses w/ Anti-Reflective Coating\nStyle CB-TSNY1-S50240208-TA",
    "price": 420,
    "images": [
      "https://cdn.shopify.com/s/files/1/0186/1574/files/CB-TSNY1-S50240208-TA_BLONDE_1_R.jpg?v=1776951352",
      "https://cdn.shopify.com/s/files/1/0186/1574/files/CB-TSNY1-S50240208-TA_BLONDE_2_R.jpg?v=1776951352",
      "https://cdn.shopify.com/s/files/1/0186/1574/files/CB-TSNY1-S50240208-TA_BLONDE_3_R.jpg?v=1776951352",
      "https://cdn.shopify.com/s/files/1/0186/1574/files/OH_MON_SPORTCase_Black_Closed_OUT_1__R_6aafad48-927f-4482-bae6-eb6b2c4c2f1a.jpg?v=1777557197"
    ],
    "category": "Accessories",
    "categorySlug": "accessories",
    "tags": [
      "Color: Brown",
      "full-price",
      "Jul26Rollout",
      "Location: Atlanta Distribution Center",
      "Location: Omni TSV",
      "Location: Todd Snyder 12 South Nashville",
      "Location: Todd Snyder Abbot Kinney",
      "Location: Todd Snyder Americana",
      "Location: Todd Snyder Armitage",
      "Location: Todd Snyder at Chestnut Hill",
      "Location: Todd Snyder at Easton Town Center",
      "Location: Todd Snyder at Fashion Island",
      "Location: Todd Snyder Bal Harbour",
      "Location: Todd Snyder Buckhead Village",
      "Location: Todd Snyder East Hampton",
      "Location: Todd Snyder Greenwich",
      "Location: Todd Snyder Hayes Valley",
      "Location: Todd Snyder Liquor Store",
      "Location: Todd Snyder Madison Park",
      "Location: Todd Snyder Marin Country Mart",
      "Location: Todd Snyder North Park",
      "Location: Todd Snyder Rockefeller",
      "Location: Todd Snyder Santana Row",
      "Location: Todd Snyder The Grove",
      "Location: Todd Snyder The Superette",
      "Location: Todd Snyder Upper East Side",
      "Location: Todd Snyder Williamsburg",
      "moscot-wythe",
      "new",
      "new arrivals",
      "new_gdf",
      "omni-available",
      "omni-meta-inv",
      "promo_excluded",
      "Style: Accessories",
      "Style: Acetate Sunglasses",
      "Style: Eyewear",
      "Style: Sunglasses",
      "third party",
      "TS Exclusive",
      "Vacation Shop"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "ts-x-moscot-wythe-sunglasses-blonde-forestblonde-v1",
        "title": "O/S / Rye / CB-TSNY1-S50240208-TA-270",
        "price": 420,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "ts-x-moscot-wythe-sunglasses-flesh-tort-g15multi",
    "title": "Todd Snyder X Moscot Wythe Sunglasses",
    "slug": "ts-x-moscot-wythe-sunglasses-flesh-tort-g15multi",
    "description": "This exclusive re-imagining of Moscot’s iconic Zilch sunglass (aka Todd’s go-to style) is inspired by the exaggerated proportions of our relaxed Wythe Suit. Crafted from a premium Italian acetate, the",
    "longDescription": "This exclusive re-imagining of Moscot’s iconic Zilch sunglass (aka Todd’s go-to style) is inspired by the exaggerated proportions of our relaxed Wythe Suit. Crafted from a premium Italian acetate, they have a thicker frame for a mid-century look. In developing it, Todd worked directly with Zach Moscot, the fifth generation to run the business from the legendary Moscot family. Each pair includes a custom chamois cleaning cloth, with a map depicting the Todd Snyder and Moscot store locations in NYC.\n\nExclusive to Todd Snyder\nKeyhole Nose Bridge\nFive-Barrel Hinge\nCustom Chamois Cleaning Cloth\nItalian Acetate Frame, Nose Pads, and Tips\nCustom Made Tint™  Lenses w/ Anti-Reflective Coating\nStyle CB-TSNY1-S50240601-54",
    "price": 420,
    "images": [
      "https://cdn.shopify.com/s/files/1/0186/1574/files/CB-TSNY1-S50240601-54_MULTI_1_R.jpg?v=1776951272",
      "https://cdn.shopify.com/s/files/1/0186/1574/files/MOSCOT_010_R_resized.jpg?v=1783371615",
      "https://cdn.shopify.com/s/files/1/0186/1574/files/CB-TSNY1-S50240601-54_MULTI_2_R.jpg?v=1776951272",
      "https://cdn.shopify.com/s/files/1/0186/1574/files/CB-TSNY1-S50240601-54_MULTI_4_R.jpg?v=1776951272",
      "https://cdn.shopify.com/s/files/1/0186/1574/files/OH_MON_SPORTCase_Black_Closed_OUT_1__R.jpg?v=1777557134"
    ],
    "category": "Accessories",
    "categorySlug": "accessories",
    "tags": [
      "Color: Multi",
      "full-price",
      "Jul26Rollout",
      "Location: Atlanta Distribution Center",
      "Location: Omni TSV",
      "Location: Todd Snyder 12 South Nashville",
      "Location: Todd Snyder Abbot Kinney",
      "Location: Todd Snyder Americana",
      "Location: Todd Snyder Armitage",
      "Location: Todd Snyder at Chestnut Hill",
      "Location: Todd Snyder at Easton Town Center",
      "Location: Todd Snyder at Fashion Island",
      "Location: Todd Snyder Bal Harbour",
      "Location: Todd Snyder Buckhead Village",
      "Location: Todd Snyder East Hampton",
      "Location: Todd Snyder Greenwich",
      "Location: Todd Snyder Hayes Valley",
      "Location: Todd Snyder Liquor Store",
      "Location: Todd Snyder Madison Park",
      "Location: Todd Snyder Marin Country Mart",
      "Location: Todd Snyder North Park",
      "Location: Todd Snyder Rockefeller",
      "Location: Todd Snyder Santana Row",
      "Location: Todd Snyder The Grove",
      "Location: Todd Snyder The Superette",
      "Location: Todd Snyder Upper East Side",
      "Location: Todd Snyder Williamsburg",
      "moscot-wythe",
      "new",
      "new arrivals",
      "new_gdf",
      "omni-available",
      "omni-meta-inv",
      "promo_excluded",
      "Style: Accessories",
      "Style: Acetate Sunglasses",
      "Style: Eyewear",
      "Style: Sunglasses",
      "third party",
      "TS Exclusive",
      "Vacation Shop"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "ts-x-moscot-wythe-sunglasses-flesh-tort-g15multi-v1",
        "title": "O/S / The BEC / CB-TSNY1-S50240601-54-951",
        "price": 420,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "fathers-day-small-medallion-tieyellow",
    "title": "The Tom Tie",
    "slug": "fathers-day-small-medallion-tieyellow",
    "description": "Our hand-stitched and untipped ties are constructed in Italy. Wear one to dress up a shirt, pair it with a sport coat or jacket, or finish off a full suit.\nThis silk tie is named after Tom, the father",
    "longDescription": "Our hand-stitched and untipped ties are constructed in Italy. Wear one to dress up a shirt, pair it with a sport coat or jacket, or finish off a full suit.\nThis silk tie is named after Tom, the father of our Director of CRM, Colleen; it’s inspired by a tie of his from the 80s. Tom, who went from the Navy to working in IT, received this original tie from his father-in-law — who also happened to be named Tom.\n\nStyle AC1511542",
    "price": 198,
    "images": [
      "https://cdn.shopify.com/s/files/1/0186/1574/files/AC1511542_Yellow_1_R.jpg?v=1781023426",
      "https://cdn.shopify.com/s/files/1/0186/1574/files/Family_ties1097_R_resize.jpg?v=1781033733"
    ],
    "category": "Accessories",
    "categorySlug": "accessories",
    "tags": [
      "BFCM Included",
      "BFCM Included Full Price",
      "Collection: Fathers Day",
      "Color: Yellow",
      "full-price",
      "jun26rollout",
      "Location: Atlanta Distribution Center",
      "Location: Omni TSV",
      "Location: Todd Snyder Greenwich",
      "new",
      "new arrivals",
      "new_gdf",
      "Occasion Shop",
      "omni-available",
      "promo_ok",
      "Style: Accessories",
      "Style: Suiting Accessories",
      "Style: Ties",
      "Style: Ties & Pocket Squares",
      "Wear to Work"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "fathers-day-small-medallion-tieyellow-v1",
        "title": "O/S / Yellow / AC1511542-901",
        "price": 198,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  },
  {
    "id": "fathers-day-big-dot-tiebrown",
    "title": "The Lou Tie",
    "slug": "fathers-day-big-dot-tiebrown",
    "description": "Our hand-stitched and untipped ties are constructed in Italy. Wear one to dress up a shirt, pair it with a sport coat or jacket, or finish off a full suit.\nThis silk tie is named after Lou, the father",
    "longDescription": "Our hand-stitched and untipped ties are constructed in Italy. Wear one to dress up a shirt, pair it with a sport coat or jacket, or finish off a full suit.\nThis silk tie is named after Lou, the father of our Designer, David; it’s inspired by a tie of his from the 70s. David remembers that once every year, his father (who works for General Motors) would visit a local haberdashery to get his clothes made — ties included.\n\nStyle AC1511535",
    "price": 198,
    "images": [
      "https://cdn.shopify.com/s/files/1/0186/1574/files/AC1511535_Brown_1_R.jpg?v=1781023431",
      "https://cdn.shopify.com/s/files/1/0186/1574/files/Family_ties1134_R_resize.jpg?v=1781035117"
    ],
    "category": "Accessories",
    "categorySlug": "accessories",
    "tags": [
      "BFCM Included",
      "BFCM Included Full Price",
      "Collection: Fathers Day",
      "Color: Brown",
      "full-price",
      "jun26rollout",
      "Location: Atlanta Distribution Center",
      "Location: Omni TSV",
      "new",
      "new arrivals",
      "new_gdf",
      "Occasion Shop",
      "omni-available",
      "promo_ok",
      "Style: Accessories",
      "Style: Suiting Accessories",
      "Style: Ties",
      "Style: Ties & Pocket Squares",
      "Wear to Work"
    ],
    "rating": 0,
    "reviewCount": 0,
    "variants": [
      {
        "id": "fathers-day-big-dot-tiebrown-v1",
        "title": "O/S / Brown / AC1511535-214",
        "price": 198,
        "available": true
      }
    ],
    "materials": [],
    "specs": {},
    "shippingInfo": "Ships within 1-2 business days. Free shipping over $50.",
    "returnsInfo": "7-day hassle-free returns.",
    "reviews": []
  }
];
export function getFeaturedProducts(): Product[] { return products.filter(p => p.rating >= 4.7).slice(0, 4); }
export function getProductsByCategory(categorySlug: string): Product[] { return products.filter(p => p.categorySlug === categorySlug); }
export const allProducts: Product[] = [...products];
