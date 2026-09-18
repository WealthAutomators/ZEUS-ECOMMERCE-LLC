"use client";

import { Product } from "@/types";
import { Container } from "@/components/ui/container";
import { Carousel } from "@/components/ui/carousel";
import { ProductCard } from "@/components/product/product-card";
import Link from "next/link";

interface ProductRailProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  items: Product[];
  viewMoreLink?: string;
  viewMoreText?: string;
  inverted?: boolean;
}

export function ProductRail({
  kicker,
  title,
  subtitle,
  items,
  viewMoreLink,
  viewMoreText = "View all",
  inverted = false,
}: ProductRailProps) {
  if (items.length === 0) return null;

  return (
    <section className={inverted ? "bg-white py-16 md:py-24" : "py-16 md:py-24"}>
      <Container>
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            {kicker && (
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">{kicker}</p>
            )}
            <h2 className="mt-2 font-display text-3xl font-medium md:text-4xl">{title}</h2>
            {subtitle && <p className="mt-2 max-w-xl text-sm text-muted-foreground">{subtitle}</p>}
          </div>
          {viewMoreLink && (
            <Link href={viewMoreLink} className="text-sm font-medium text-accent hover:underline">
              {viewMoreText}
            </Link>
          )}
        </div>
        <Carousel slidesToShow={4} className="px-8" showArrows>
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </Carousel>
      </Container>
    </section>
  );
}
