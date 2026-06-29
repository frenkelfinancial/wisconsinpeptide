"use client";

import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { Flask, MagnifyingGlass, FunnelSimple } from "@phosphor-icons/react";
import ProductCard from "@/components/ProductCard";
import { products, CATEGORIES } from "@/lib/products";
import type { Category } from "@/lib/products";

const ALL = "All" as const;
type Filter = typeof ALL | Category;

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState<Filter>(ALL);
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchesCat = activeCategory === ALL || p.category === activeCategory;
      const matchesSearch =
        search.trim() === "" ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.mechanism.toLowerCase().includes(search.toLowerCase()) ||
        p.tagline.toLowerCase().includes(search.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, search]);

  return (
    <>
      {/* Page header */}
      <section className="bg-[#111111] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-2 mb-3">
              <Flask size={16} weight="fill" className="text-[#C5050C]" />
              <span className="text-xs font-semibold text-[#C5050C] uppercase tracking-widest">
                Research Use Only
              </span>
            </div>
            <h1
              className="text-3xl lg:text-4xl font-bold text-white mb-3"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Peptide Catalog
            </h1>
            <p className="text-white/60 text-base max-w-[55ch]">
              {products.length} research-grade peptides, all third-party verified with Certificate
              of Analysis. Not for human consumption.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Disclaimer band */}
      <div className="bg-[#C5050C]/8 border-b border-[#C5050C]/20 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-[#C5050C] font-semibold text-center">
            All products on this page are intended for in-vitro scientific research only. Not for
            human or veterinary use. You must be 18+ to purchase.
          </p>
        </div>
      </div>

      {/* Filters */}
      <section className="bg-white border-b border-[#E0E0E0] sticky top-[64px] z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
            {/* Search */}
            <div className="relative w-full sm:w-72">
              <MagnifyingGlass
                size={16}
                weight="bold"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#888888]"
              />
              <input
                type="text"
                placeholder="Search peptides..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 border border-[#E0E0E0] rounded-lg text-sm text-[#111111] placeholder-[#AAAAAA] focus:outline-none focus:border-[#C5050C] focus:ring-1 focus:ring-[#C5050C]/20 transition-colors"
              />
            </div>

            {/* Category pills */}
            <div className="flex items-center gap-2 flex-wrap">
              <FunnelSimple size={14} className="text-[#888888] shrink-0" />
              {([ALL, ...CATEGORIES] as Filter[]).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-full border whitespace-nowrap transition-all duration-150 ${
                    activeCategory === cat
                      ? "bg-[#C5050C] text-white border-[#C5050C]"
                      : "text-[#555555] border-[#E0E0E0] hover:border-[#C5050C]/40 hover:text-[#C5050C]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product grid */}
      <section className="py-10 bg-[#F6F6F6] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-24">
              <Flask size={40} weight="thin" className="text-[#BBBBBB] mx-auto mb-4" />
              <p className="text-[#888888] font-medium">
                No peptides found matching your search.
              </p>
              <button
                onClick={() => { setSearch(""); setActiveCategory(ALL); }}
                className="mt-3 text-sm text-[#C5050C] hover:underline underline-offset-4"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <>
              <p className="text-xs text-[#888888] font-medium mb-6">
                Showing {filtered.length} of {products.length} products
                {activeCategory !== ALL && ` in ${activeCategory}`}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                {filtered.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Research disclaimer */}
      <section className="bg-white border-t border-[#E0E0E0] py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#F6F6F6] border border-[#E0E0E0] rounded-xl p-6">
            <h3
              className="font-bold text-[#111111] mb-2 flex items-center gap-2"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              <Flask size={16} weight="fill" className="text-[#C5050C]" />
              Research Use Only - Important Notice
            </h3>
            <p className="text-sm text-[#666666] leading-relaxed">
              All peptides listed on this page are sold strictly for in-vitro scientific research
              and are intended for use by qualified researchers in appropriate laboratory settings.
              These compounds have not been evaluated by the FDA and are not approved for human or
              veterinary use. They are not dietary supplements, drugs, or medical devices. Product
              descriptions reference published scientific literature and are provided for educational
              context only. Wisconsin Peptides makes no therapeutic claims. Misuse of these
              compounds is the sole responsibility of the purchaser.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
