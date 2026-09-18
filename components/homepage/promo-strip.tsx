import Link from "next/link";
import { promoStrip } from "@/data/homepage";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export function PromoStrip() {
  return (
    <section className="bg-primary text-primary-foreground">
      <Container className="flex flex-col items-start justify-between gap-6 py-12 md:flex-row md:items-center md:py-16">
        <div>
          <h2 className="font-display text-3xl font-medium md:text-4xl">{promoStrip.title}</h2>
          <p className="mt-2 text-sm text-white/70">{promoStrip.description}</p>
        </div>
        <Button asChild size="lg" className="bg-white text-foreground hover:bg-white/90">
          <Link href={promoStrip.buttonLink}>{promoStrip.buttonText}</Link>
        </Button>
      </Container>
    </section>
  );
}
