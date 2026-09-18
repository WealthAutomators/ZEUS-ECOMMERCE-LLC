import { company } from "@/data/company";
import { testimonials } from "@/data/testimonials";
import { PageHero, PageSection } from "@/components/ui/page-layout";
import { Container } from "@/components/ui/container";
import { StarRating } from "@/components/ui/star-rating";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Check, Award, Compass, Layers } from "lucide-react";

export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <>
      <PageHero
        title={`About ${company.name}`}
        description={company.description}
        breadcrumbs={[{ label: "About Us" }]}
      />

      <Container className="pb-16">
        <div className="grid items-center gap-10 py-12 md:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/5] overflow-hidden border border-border bg-muted sm:aspect-[4/3]">
            <Image
              src="/banners/about.jpg"
              alt="Stonewashed linen bedding in a contemporary bedroom"
              fill
              className="object-cover"
              sizes="50vw"
            />
          </div>
          <PageSection title="Our approach">
            <p>
              ZEUS ECOMMERCE LLC was founded in Cupertino to sell products that feel as considered
              as the rooms and desks they live in. We look for intelligence in the object — in the
              material, the proportion, and the way it behaves after the novelty fades.
            </p>
            <p className="mt-4">
              The assortment is broad on purpose: technology, workspace, home, travel, and everyday
              essentials, edited so none of it feels like a gadget aisle or a lifestyle catalog.
              Based at {company.address.street}, we ship nationwide and support every order from a
              real team.
            </p>
          </PageSection>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Layers, title: "An edited mix", desc: "Technology, home, travel, and personal objects in one considered store." },
            { icon: Award, title: "Design that works", desc: "Selected for material quality, proportion, and daily performance." },
            { icon: Compass, title: "California-made sense", desc: "A Cupertino point of view: precise, useful, and quietly contemporary." },
            { icon: Check, title: "Straightforward service", desc: "30-day returns, complimentary shipping over $75, and weekday support." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="border border-border bg-card p-6">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                <Icon className="h-5 w-5 text-foreground" />
              </div>
              <h3 className="font-medium">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>

        <PageSection title="What customers say" className="mt-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {testimonials.map((t) => (
              <div key={t.id} className="border border-border bg-card p-6">
                <StarRating rating={t.rating} showCount={false} size="md" />
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">&ldquo;{t.text}&rdquo;</p>
                <p className="mt-4 text-sm font-medium">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.location}</p>
              </div>
            ))}
          </div>
        </PageSection>

        <div className="mt-12 text-center">
          <Button asChild size="lg">
            <Link href="/shop">Shop the edit</Link>
          </Button>
        </div>
      </Container>
    </>
  );
}
