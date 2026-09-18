import Image from "next/image";
import Link from "next/link";
import { brandPhilosophy } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function BrandPhilosophy() {
  return (
    <section className="bg-white py-16 md:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent">{brandPhilosophy.kicker}</p>
            <h2 className="mt-4 font-display text-3xl font-medium leading-tight md:text-5xl">
              {brandPhilosophy.title}
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">{brandPhilosophy.body}</p>
            <Button asChild variant="outline" className="mt-8">
              <Link href="/about">Read our approach</Link>
            </Button>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden bg-muted sm:aspect-[5/4]">
            <Image
              src={brandPhilosophy.image}
              alt="Contemporary interior with a round wall mirror"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
