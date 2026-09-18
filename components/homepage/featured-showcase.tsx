"use client";

import Image from "next/image";
import Link from "next/link";
import { getProductsBySlugs } from "@/data/products";
import { homepageFeaturedSlugs } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { ProductCard } from "@/components/product/product-card";
import { formatPrice } from "@/lib/format";
import { Button } from "@/components/ui/button";

export function FeaturedShowcase() {
  const items = getProductsBySlugs(homepageFeaturedSlugs);
  const [hero, secondary, ...rest] = items;
  if (!hero) return null;

  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        <div className="mb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-muted-foreground">Featured</p>
          <h2 className="mt-2 font-display text-3xl font-medium md:text-4xl">Objects with presence</h2>
        </div>

        <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
          <Link href={`/product/${hero.slug}`} className="group relative overflow-hidden bg-muted lg:col-span-7">
            <div className="relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-auto lg:min-h-[640px]">
              <Image
                src={hero.images[0]}
                alt={hero.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/70 to-transparent p-6 text-white md:p-8">
              <p className="text-xs uppercase tracking-[0.2em] text-white/70">{hero.category}</p>
              <h3 className="mt-2 font-display text-2xl md:text-3xl">{hero.name}</h3>
              <p className="mt-2 text-sm text-white/80">{formatPrice(hero.salePrice ?? hero.price)}</p>
            </div>
          </Link>

          <div className="flex flex-col gap-4 lg:col-span-5">
            {secondary && (
              <Link href={`/product/${secondary.slug}`} className="group relative min-h-[260px] overflow-hidden bg-muted lg:flex-1">
                <Image
                  src={secondary.images[0]}
                  alt={secondary.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/65 to-transparent p-5 text-white">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/70">{secondary.category}</p>
                  <h3 className="mt-1 font-display text-xl">{secondary.name}</h3>
                </div>
              </Link>
            )}
            <div className="grid grid-cols-2 gap-4">
              {rest.slice(0, 2).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
          {rest.slice(2, 6).map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button asChild variant="outline">
            <Link href="/shop">View all products</Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
