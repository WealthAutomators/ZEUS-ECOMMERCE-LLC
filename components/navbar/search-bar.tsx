"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { searchProducts } from "@/data/products";
import { Input } from "@/components/ui/input";
import { formatPrice } from "@/lib/format";

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const searchResults = searchQuery.length > 0 ? searchProducts(searchQuery).slice(0, 6) : [];

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setSearchQuery("");
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      onClose();
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[70]" role="dialog" aria-modal="true" aria-label="Search products">
      <button type="button" className="absolute inset-0 bg-foreground/40" aria-label="Close search" onClick={onClose} />
      <div className="relative mx-auto mt-16 w-full max-w-2xl px-4">
        <div className="overflow-hidden rounded-lg border border-border bg-white shadow-xl">
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 border-b border-border px-3">
            <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
            <Input
              ref={inputRef}
              type="search"
              placeholder="Search products, rooms, materials…"
              className="h-14 border-0 shadow-none focus-visible:ring-0"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search products"
            />
            <button type="button" onClick={onClose} className="p-2 text-muted-foreground hover:text-foreground" aria-label="Close search">
              <X className="h-4 w-4" />
            </button>
          </form>
          {searchQuery.trim().length > 0 && (
            <div className="py-2">
              {searchResults.length > 0 ? (
                <>
                  {searchResults.map((product) => (
                    <Link
                      key={product.id}
                      href={`/product/${product.slug}`}
                      className="flex items-center gap-3 px-4 py-2.5 hover:bg-muted"
                      onClick={onClose}
                    >
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-muted">
                        <Image src={product.images[0]} alt={product.name} fill className="object-cover" sizes="48px" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{product.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {product.category} · {formatPrice(product.salePrice ?? product.price)}
                        </p>
                      </div>
                    </Link>
                  ))}
                  <button
                    type="button"
                    className="w-full border-t border-border px-4 py-3 text-left text-sm font-medium text-accent"
                    onClick={() => {
                      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
                      onClose();
                    }}
                  >
                    View all results for &quot;{searchQuery}&quot;
                  </button>
                </>
              ) : (
                <p className="px-4 py-6 text-sm text-muted-foreground">No products found for &quot;{searchQuery}&quot;.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function SearchBar() {
  return null;
}
