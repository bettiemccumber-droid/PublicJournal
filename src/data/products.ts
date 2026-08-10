import type { Product } from "@/types";

/**
 * Product catalog with detailed reviews for PublicJournal.
 */
export const products: Product[] = [
  {
    slug: "sony-wf-1000xm5",
    name: "Sony WF-1000XM5",
    tagline: "Industry-leading noise cancellation in a compact form",
    description:
      "Premium wireless earbuds with best-in-class ANC, LDAC hi-res audio, and 8-hour battery life.",
    longDescription: `
The Sony WF-1000XM5 represents the pinnacle of true wireless earbud engineering. Sony redesigned the driver unit with a new Dynamic Driver X and integrated processor V2, delivering richer bass and clearer vocals than any previous generation.

After three months of daily use across commutes, gym sessions, and international flights, these earbuds consistently impress. The noise cancellation adapts intelligently to your environment — automatically adjusting when you move from a quiet office to a busy street.

Sound quality is exceptional with LDAC codec support on compatible devices. The default tuning is warm and engaging, but the Sony Headphones Connect app offers a 5-band EQ and custom presets.

Comfort has been significantly improved with a smaller, lighter design (5.9g per bud). The new polyurethane foam tips create an excellent seal without the pressure of previous models.
    `.trim(),
    price: "$299",
    rating: 4.8,
    reviewCount: 2847,
    image:
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcf?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=80",
      "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=800&q=80",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=80",
    ],
    category: "Audio",
    pros: [
      "Best-in-class active noise cancellation",
      "LDAC hi-res wireless audio support",
      "Comfortable for extended wear",
      "Excellent call quality with bone conduction sensor",
      "Multipoint connection (two devices)",
    ],
    cons: [
      "Premium price point",
      "No wireless charging case on base model",
      "Touch controls can be overly sensitive",
    ],
    verdict:
      "The Sony WF-1000XM5 are the best wireless earbuds you can buy in 2025. If budget allows, they're our top recommendation for anyone who values sound quality and noise cancellation.",
    affiliateNote: "We may earn a commission from purchases made through our links.",
  },
  {
    slug: "flexispot-e7-pro",
    name: "FlexiSpot E7 Pro Plus",
    tagline: "Stable, quiet, and affordable electric standing desk",
    description:
      "Dual-motor standing desk with 355 lb capacity, memory presets, and near-silent operation under 50 dB.",
    longDescription: `
The FlexiSpot E7 Pro Plus has become the go-to recommendation for home office standing desks, and after six months of daily use, we understand why.

The dual-motor system lifts smoothly from 22.8 to 48.4 inches in about 15 seconds. At maximum height with dual 27-inch monitors, wobble is minimal — a common weakness in desks at this price point.

Assembly took approximately 45 minutes with clear instructions. The frame feels substantial with heavy-gauge steel, and the keypad with four memory presets makes switching between sitting and standing effortless.

We tested the desk with a combined load of 180 lbs (dual monitors, monitor arm, laptop, speakers) with zero performance issues. The anti-collision system detected obstacles reliably during our testing.
    `.trim(),
    price: "$549",
    rating: 4.7,
    reviewCount: 1523,
    image:
      "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=800&q=80",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
      "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&q=80",
    ],
    category: "Office Furniture",
    pros: [
      "Excellent stability at all heights",
      "Whisper-quiet dual motors (< 50 dB)",
      "355 lb weight capacity",
      "Four memory height presets",
      "Great value compared to premium brands",
    ],
    cons: [
      "Desktop sold separately (or as bundle)",
      "Limited color options for frame",
      "Cable management tray is an add-on",
    ],
    verdict:
      "The FlexiSpot E7 Pro Plus delivers premium standing desk performance at a mid-range price. It's our top pick for home offices and the best overall value in the category.",
    affiliateNote: "We may earn a commission from purchases made through our links.",
  },
  {
    slug: "asus-zenscreen-mb16ac",
    name: "ASUS ZenScreen MB16AC",
    tagline: "Ultra-slim portable monitor for work on the go",
    description:
      "15.6-inch Full HD portable USB-C monitor weighing just 1.6 lbs with built-in smart case stand.",
    longDescription: `
The ASUS ZenScreen MB16AC solves a problem every mobile worker faces: not enough screen real estate. This 15.6-inch portable monitor slips into a laptop bag alongside your main machine and sets up in seconds via a single USB-C cable.

The IPS panel delivers 1920x1080 resolution with 99% sRGB color coverage — accurate enough for photo editing and design review on the go. Brightness reaches 220 nits, which is adequate for most indoor environments though outdoor use is challenging.

The included smart case is genuinely clever — it magnetically attaches to the monitor and folds into multiple stand angles. No separate stand to carry or lose.

We used the ZenScreen daily for two months during coffee shop work sessions and hotel stays. Setup consistently took under 10 seconds, and the single-cable USB-C connection meant no hunting for power outlets.
    `.trim(),
    price: "$229",
    rating: 4.6,
    reviewCount: 987,
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80",
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80",
      "https://images.unsplash.com/photo-1587613864521-866c9d4a4a88?w=800&q=80",
    ],
    category: "Monitors",
    pros: [
      "Ultra-light at 1.6 lbs",
      "Single USB-C cable for power and video",
      "Smart case doubles as adjustable stand",
      "Excellent color accuracy (99% sRGB)",
      "Compatible with all major platforms",
    ],
    cons: [
      "220 nits brightness limits outdoor use",
      "No touchscreen option",
      "Mini HDMI adapter sold separately",
    ],
    verdict:
      "The ASUS ZenScreen MB16AC is the best portable monitor for most users. Its combination of weight, image quality, and hassle-free setup makes it an essential tool for remote workers.",
    affiliateNote: "We may earn a commission from purchases made through our links.",
  },
  {
    slug: "macbook-air-m3",
    name: "MacBook Air M3",
    tagline: "The best laptop for most people, now even faster",
    description:
      "Apple's ultraportable laptop with M3 chip, 18-hour battery, and stunning Liquid Retina display.",
    longDescription: `
The MacBook Air M3 continues Apple's tradition of making premium computing accessible. At 2.7 pounds, it's the laptop we reach for when heading to a meeting, working from a café, or traveling light.

The M3 chip delivers a noticeable bump over the M2 in GPU-intensive tasks — we saw 20% faster renders in Lightroom and smoother 4K timeline scrubbing in Final Cut Pro. For everyday tasks like browsing, email, and document editing, the difference is subtle but the baseline performance is already excellent.

The Liquid Retina display remains one of the best in any laptop under $1,500. Colors are vibrant, text is sharp, and the 500-nit brightness handles well-lit rooms comfortably.

Battery life is the headline feature. In our testing, we consistently achieved 14-16 hours of mixed use — enough for a full workday without carrying a charger.
    `.trim(),
    price: "$1,099",
    rating: 4.9,
    reviewCount: 4521,
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80",
      "https://images.unsplash.com/photo-1611186875488-46d61a5b4239?w=800&q=80",
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    ],
    category: "Laptops",
    pros: [
      "Exceptional performance per watt",
      "14-16 hour real-world battery life",
      "Stunning Liquid Retina display",
      "Fanless silent operation",
      "Premium build quality at 2.7 lbs",
    ],
    cons: [
      "Only two USB-C ports",
      "60Hz display (no ProMotion)",
      "Base 8GB RAM insufficient for power users",
      "Midnight color shows fingerprints",
    ],
    verdict:
      "The MacBook Air M3 is the default laptop recommendation for 2025. Unless you need more ports, a high-refresh display, or heavy GPU workloads, this is the laptop to buy.",
    affiliateNote: "We may earn a commission from purchases made through our links.",
  },
  {
    slug: "keychron-q1-pro",
    name: "Keychron Q1 Pro",
    tagline: "Premium mechanical keyboard for work and play",
    description:
      "Wireless mechanical keyboard with hot-swappable switches, aluminum body, and QMK/VIA support.",
    longDescription: `
The Keychron Q1 Pro bridges the gap between enthusiast mechanical keyboards and practical daily drivers. Its CNC-milled aluminum body gives it a satisfying heft that prevents sliding during intense typing sessions.

Hot-swappable switches mean you can experiment with different tactile profiles without soldering. We tested Gateron Pro Browns (included), Cherry MX Blues, and Akko Cream Yellows — swapping took about 30 seconds per switch.

Wireless connectivity via Bluetooth 5.1 supports up to three devices with easy switching. Battery life lasted approximately two weeks with RGB off and moderate daily use. USB-C wired mode provides a lag-free experience for gaming.

The QMK/VIA firmware support unlocks full key remapping, macro programming, and layer customization — features typically found on keyboards costing twice as much.
    `.trim(),
    price: "$199",
    rating: 4.7,
    reviewCount: 756,
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80",
      "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800&q=80",
      "https://images.unsplash.com/photo-1595225478211-ac9d73368349?w=800&q=80",
    ],
    category: "Peripherals",
    pros: [
      "Premium aluminum build quality",
      "Hot-swappable switches (no soldering)",
      "QMK/VIA firmware customization",
      "Wireless + wired dual mode",
      "Excellent stock keycaps (OSA profile PBT)",
    ],
    cons: [
      "Heavy at 1.7 kg — not portable",
      "Higher price than plastic alternatives",
      "No dedicated 2.4GHz dongle",
    ],
    verdict:
      "The Keychron Q1 Pro is the mechanical keyboard we'd recommend to anyone making their first upgrade from a membrane board. Build quality and customization options punch well above its price.",
    affiliateNote: "We may earn a commission from purchases made through our links.",
  },
  {
    slug: "logitech-mx-master-3s",
    name: "Logitech MX Master 3S",
    tagline: "The ultimate productivity mouse for professionals",
    description:
      "Ergonomic wireless mouse with MagSpeed scroll wheel, 8K DPI sensor, and multi-device connectivity.",
    longDescription: `
The Logitech MX Master 3S has been our daily driver for over a year, and it remains the most refined productivity mouse on the market. The sculpted ergonomic shape supports your hand naturally, reducing wrist strain during long work sessions.

The MagSpeed electromagnetic scroll wheel is the star feature — it switches seamlessly between ratchet mode for precise line-by-line scrolling and free-spin mode for flying through long documents. Once you've used it, every other scroll wheel feels broken.

The 8K DPI sensor tracks flawlessly on any surface including glass. Quiet clicks (90% quieter than MX Master 3) make it office-friendly, and the thumb wheel provides horizontal scrolling in creative apps.

Logitech Flow enables cursor movement across three computers (Mac and Windows) with clipboard sharing — a game-changer for multi-machine setups.
    `.trim(),
    price: "$99",
    rating: 4.8,
    reviewCount: 3102,
    image:
      "https://images.unsplash.com/photo-1527864551097-7fd93d32a46b?w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1527864551097-7fd93d32a46b?w=800&q=80",
      "https://images.unsplash.com/photo-1615667243544-447c23d85f7a?w=800&q=80",
      "https://images.unsplash.com/photo-1625729425500-67b0927f41e6?w=800&q=80",
    ],
    category: "Peripherals",
    pros: [
      "Best-in-class ergonomic design",
      "MagSpeed adaptive scroll wheel",
      "Multi-device Flow across Mac/Windows",
      "Tracks on glass and any surface",
      "70-day battery life",
    ],
    cons: [
      "Right-handed only (no left-hand version)",
      "Too large for small hands",
      "Premium price for a mouse",
    ],
    verdict:
      "If you spend hours at a computer daily, the MX Master 3S is worth every penny. It's the single peripheral upgrade that most improves daily productivity.",
    affiliateNote: "We may earn a commission from purchases made through our links.",
  },
];

/**
 * Retrieve a single product by its URL slug.
 * @param slug - Product URL slug
 */
export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}
