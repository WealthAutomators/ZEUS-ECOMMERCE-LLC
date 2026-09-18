"use client";

import Image from "next/image";
import Link from "next/link";
import { getProductBySlug } from "@/data/products";
import { spotlightProductSlug } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";

export function ProductSpotlight() {
  const product = getProductBySlug(spotlightProductSlug);
  if (!product) return null;

  const specs = Object.entries(product.specifications).slice(0, 4);

  return (
    <section className="border-y border-border bg-[#ecece8] py-16 md:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="relative aspect-square overflow-hidden bg-white lg:col-span-7">
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </div>
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent">Product Spotlight</p>
            <h2 className="mt-4 font-display text-3xl font-medium leading-tight md:text-5xl">{product.name}</h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground md:text-base">{product.description}</p>
            <p className="mt-6 text-xl font-medium">{formatPrice(product.salePrice ?? product.price)}</p>
            <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-border pt-6">
              {specs.map(([key, value]) => (
                <div key={key}>
                  <dt className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{key}</dt>
                  <dd className="mt-1 text-sm font-medium">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href={`/product/${product.slug}`}>View product</Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/categories/technology">Shop technology</Link>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
