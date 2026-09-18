"use client";

import { Navbar } from "@/components/navbar/navbar";
import { company } from "@/data/company";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/constants";

export function SiteHeader() {
  return (
    <div className="sticky top-0 z-50">
      <div className="bg-primary text-primary-foreground">
        <p className="px-4 py-1.5 text-center text-[11px] font-medium tracking-[0.16em] uppercase">
          Complimentary shipping over ${FREE_SHIPPING_THRESHOLD} · {company.address.city}
        </p>
      </div>
      <Navbar />
    </div>
  );
}
