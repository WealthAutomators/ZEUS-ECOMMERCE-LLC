import { Feature, HeroSlide, PromoBanner } from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/zeus-campaign.jpg",
    headline: "Designed for How You Live Next",
    description:
      "A Cupertino edit of useful objects for work, home, and the space between — selected for how they actually perform.",
    ctaText: "Shop the Edit",
    ctaLink: "/shop",
    secondaryCtaText: "New Arrivals",
    secondaryCtaLink: "/new-arrivals",
  },
];

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Complimentary Shipping",
    description: "Free shipping on orders over $75. Delivered in 3–5 business days.",
  },
  {
    id: "2",
    icon: "shield",
    title: "Secure Checkout",
    description: "Your payment information is protected with industry-standard encryption.",
  },
  {
    id: "3",
    icon: "rotate",
    title: "Easy Returns",
    description: "Hassle-free 30-day returns on most items. We make it simple.",
  },
  {
    id: "4",
    icon: "headphones",
    title: "Customer Support",
    description: "Our team is available Mon–Fri, 9am–6pm PT, for orders and questions.",
  },
  {
    id: "5",
    icon: "star",
    title: "Considered Selection",
    description: "Every product is chosen for design, usefulness, and how it lives day to day.",
  },
];

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageDealsSlugs = [
  "standing-desk-lamp",
  "precision-kitchen-scale",
] as const;

export const homepageBestsellerSlugs = [
  "field-compact-projector",
  "linen-bedding-set",
  "canvas-weekender",
  "hotel-stripe-towels",
  "commuter-tumbler",
  "yoga-mat",
  "pour-over-set",
  "leather-wallet",
] as const;

export const homepageFeaturedSlugs = [
  "field-compact-projector",
  "linen-bedding-set",
  "canvas-weekender",
  "arc-floor-lamp",
  "saffron-daypack",
  "standing-desk-lamp",
  "round-wall-mirror",
  "minimal-wristwatch",
] as const;

export const homepageNewArrivalSlugs = [
  "field-compact-projector",
  "window-task-lamp",
  "weekly-field-planner",
  "glass-vase-set",
  "saffron-daypack",
  "waxed-canvas-rucksack",
  "everyday-tee-set",
] as const;

export const homepageSmartEverydaySlugs = [
  "weekly-field-planner",
  "lined-desk-notebook",
  "commuter-tumbler",
  "leather-wallet",
  "compact-led-flashlight",
  "minimal-wristwatch",
  "porcelain-studio-mug",
  "window-task-lamp",
] as const;

export const homepageModernHomeSlugs = [
  "linen-bedding-set",
  "arc-floor-lamp",
  "round-wall-mirror",
  "quiet-wall-clock",
  "ceramic-studio-planter",
  "hotel-stripe-towels",
  "knit-throw",
  "reed-diffuser",
] as const;

export const homepageTravelSlugs = [
  "canvas-weekender",
  "saffron-daypack",
  "waxed-canvas-rucksack",
  "leather-field-messenger",
  "trail-binoculars",
  "round-picnic-throw",
  "commuter-tumbler",
  "field-flask",
] as const;

export const spotlightProductSlug = "field-compact-projector";

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "Carry Less. Arrive Ready.",
  description:
    "Weekenders, daypacks, and the small tools that travel well — selected for the way California actually moves.",
  buttonText: "Shop Travel",
  buttonLink: "/categories/travel",
  image: "/banners/campaign-secondary.jpg",
};

export const aboutSection = {
  title: "A quieter kind of useful.",
  description:
    "ZEUS ECOMMERCE LLC curates modern products around how people actually live and work — from Cupertino outward. We look for objects that are intelligent, well-made, and worth keeping.",
  checklist: [
    "Selected for design and daily use",
    "Balanced across technology, home, and travel",
    "Complimentary shipping over $75",
    "Support from a real team, Monday through Friday",
  ],
  buttonText: "Our Approach",
  buttonLink: "/about",
  image: "/banners/philosophy.jpg",
};

export const featuredCollection = {
  title: "Featured",
  description: "Pieces with more presence — lighting, carry, and the objects we return to.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "technology",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Technology", slug: "technology" },
  { label: "Home", slug: "home" },
  { label: "Travel", slug: "travel" },
  { label: "Workspace", slug: "workspace" },
];

export const newsletter = {
  title: "Notes from the edit",
  description: "New arrivals, considered objects, and the occasional offer — no noise.",
  placeholder: "Email address",
  buttonText: "Subscribe",
};

export const zeusEdit = {
  kicker: "The Zeus Edit",
  title: "Useful, intelligent, well-designed.",
  statement:
    "We sell products that earn their place: tools for work, objects for home, and the small systems that make everyday life feel more precise. Nothing ornamental. Nothing that does not perform.",
};

export const brandPhilosophy = {
  kicker: "Why Zeus",
  title: "Selected around real rooms, real desks, real days.",
  body: "ZEUS ECOMMERCE LLC is a Cupertino retailer of modern products designed around how people actually live and work. We look for intelligence in the object — in the material, the proportion, and the way it behaves after the novelty fades.",
  image: "/banners/philosophy.jpg",
};

export const promoStrip = {
  title: "Complimentary shipping over $75",
  description: "Orders within the contiguous United States. Easy 30-day returns.",
  buttonText: "Shop All",
  buttonLink: "/shop",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];
