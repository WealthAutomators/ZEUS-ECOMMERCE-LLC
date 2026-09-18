import { FullBleedHero } from "@/components/homepage/full-bleed-hero";
import { ZeusEdit } from "@/components/homepage/zeus-edit";
import { ShopByCategory } from "@/components/homepage/shop-by-category";
import { FeaturedShowcase } from "@/components/homepage/featured-showcase";
import { ProductSpotlight } from "@/components/homepage/product-spotlight";
import { ProductRail } from "@/components/homepage/product-rail";
import { SecondaryCampaign } from "@/components/homepage/secondary-campaign";
import { PromoStrip } from "@/components/homepage/promo-strip";
import { BrandPhilosophy } from "@/components/homepage/brand-philosophy";
import { Newsletter } from "@/components/homepage/newsletter";
import { getProductsBySlugs } from "@/data/products";
import {
  homepageBestsellerSlugs,
  homepageModernHomeSlugs,
  homepageNewArrivalSlugs,
  homepageSmartEverydaySlugs,
  homepageTravelSlugs,
} from "@/data/homepage";

export default function HomePage() {
  return (
    <>
      <FullBleedHero />
      <ZeusEdit />
      <ShopByCategory />
      <FeaturedShowcase />
      <ProductSpotlight />
      <ProductRail
        kicker="Just in"
        title="New arrivals"
        items={getProductsBySlugs(homepageNewArrivalSlugs)}
        viewMoreLink="/new-arrivals"
      />
      <ProductRail
        kicker="Smart Everyday"
        title="Useful on ordinary days"
        subtitle="Organization, workspace, personal utility, and the small tools that keep a routine precise."
        items={getProductsBySlugs(homepageSmartEverydaySlugs)}
        viewMoreLink="/categories/everyday"
        inverted
      />
      <ProductRail
        kicker="Modern Home"
        title="Rooms, not gadgets"
        subtitle="Lighting, linen, organization, kitchen, and objects that belong in a contemporary house."
        items={getProductsBySlugs(homepageModernHomeSlugs)}
        viewMoreLink="/categories/home"
      />
      <ProductRail
        kicker="Travel / Move"
        title="Carry, commute, go"
        subtitle="Bags, portable tools, and the systems that make leaving the house simpler."
        items={getProductsBySlugs(homepageTravelSlugs)}
        viewMoreLink="/categories/travel"
        inverted
      />
      <ProductRail
        kicker="Proven"
        title="Best sellers"
        items={getProductsBySlugs(homepageBestsellerSlugs)}
        viewMoreLink="/best-sellers"
      />
      <SecondaryCampaign />
      <PromoStrip />
      <BrandPhilosophy />
      <Newsletter />
    </>
  );
}
