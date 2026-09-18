"use client";

import Image from "next/image";
import Link from "next/link";
import { promotionalBanner } from "@/data/homepage";
import { Button } from "@/components/ui/button";

export function SecondaryCampaign() {
  const banner = promotionalBanner;

  return (
    <section className="relative min-h-[480px] overflow-hidden md:min-h-[560px]">
      <Image
        src={banner.image}
        alt={banner.title}
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-foreground/35" />
      <div className="relative flex min-h-[480px] items-center justify-center px-6 py-20 text-center md:min-h-[560px]">
        <div className="max-w-3xl text-white">
          <h2 className="font-display text-4xl font-medium leading-tight sm:text-6xl md:text-7xl">
            {banner.title}
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-base text-white/85">{banner.description}</p>
          <Button asChild size="lg" className="mt-8 bg-white text-foreground hover:bg-white/90">
            <Link href={banner.buttonLink}>{banner.buttonText}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
