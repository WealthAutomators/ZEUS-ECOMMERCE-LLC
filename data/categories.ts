import { Category } from "@/types";
import { products } from "./products";

export const categories: Category[] = [
  {
    id: "1",
    slug: "technology",
    name: "Technology",
    image: "/categories/technology.jpg",
    description: "Useful devices and tools designed with quiet precision.",
    productCount: products.filter((p) => p.categorySlug === "technology").length,
  },
  {
    id: "2",
    slug: "workspace",
    name: "Workspace",
    image: "/categories/workspace.jpg",
    description: "Desks, lighting, and objects that keep work considered.",
    productCount: products.filter((p) => p.categorySlug === "workspace").length,
  },
  {
    id: "3",
    slug: "home",
    name: "Home",
    image: "/categories/home.jpg",
    description: "Lighting, textiles, and objects for contemporary rooms.",
    productCount: products.filter((p) => p.categorySlug === "home").length,
  },
  {
    id: "4",
    slug: "travel",
    name: "Travel",
    image: "/categories/travel.jpg",
    description: "Carry, commute, and move with less friction.",
    productCount: products.filter((p) => p.categorySlug === "travel").length,
  },
  {
    id: "5",
    slug: "everyday",
    name: "Everyday",
    image: "/categories/everyday.jpg",
    description: "Small essentials that earn a place in daily life.",
    productCount: products.filter((p) => p.categorySlug === "everyday").length,
  },
  {
    id: "6",
    slug: "personal",
    name: "Personal",
    image: "/categories/personal.jpg",
    description: "Apparel, care, and wellness for a modern routine.",
    productCount: products.filter((p) => p.categorySlug === "personal").length,
  },
  {
    id: "7",
    slug: "outdoor",
    name: "Outdoor",
    image: "/categories/outdoor.jpg",
    description: "Portable utility for weekends, trails, and open air.",
    productCount: products.filter((p) => p.categorySlug === "outdoor").length,
  },
  {
    id: "8",
    slug: "gifts",
    name: "Gifts",
    image: "/categories/gifts.jpg",
    description: "Considered pieces ready to give.",
    productCount: products.filter((p) => p.categorySlug === "gifts").length,
  },
  {
    id: "9",
    slug: "do-it-yourself",
    name: "Do It Yourself",
    image: "/categories/do-it-yourself.jpg",
    description: "Hand tools and small hardware for repairs and weekend projects.",
    productCount: products.filter((p) => p.categorySlug === "do-it-yourself").length,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
