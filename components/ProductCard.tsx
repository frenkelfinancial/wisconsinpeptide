"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ShoppingCart, Flask, CheckCircle, ArrowRight } from "@phosphor-icons/react";
import type { Product } from "@/lib/products";

type Props = {
  product: Product;
  index?: number;
};

export default function ProductCard({ product, index = 0 }: Props) {
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  }

  const variant = product.variants[selectedVariant];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, boxShadow: "0 16px 48px rgba(197, 5, 12, 0.1)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        default: { duration: 0.5, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] },
        y: { type: "spring", stiffness: 380, damping: 22 },
        boxShadow: { duration: 0.2 },
      }}
      className="bg-white border border-[#E0E0E0] rounded-xl overflow-hidden flex flex-col group hover:border-[#C5050C]/30 transition-colors duration-300"
    >
      {/* Image */}
      <div className="relative h-44 bg-[#F6F6F6] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          <span className="bg-[#C5050C] text-white text-[10px] font-bold px-2 py-1 rounded tracking-wide">
            RESEARCH ONLY
          </span>
          {product.popular && (
            <span className="bg-[#111111] text-white text-[10px] font-bold px-2 py-1 rounded tracking-wide">
              POPULAR
            </span>
          )}
        </div>
        {!product.inStock && (
          <div className="absolute inset-0 bg-white/70 flex items-center justify-center">
            <span className="font-bold text-[#666666] text-sm">Out of Stock</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        {/* Category */}
        <div className="flex items-center gap-1.5 mb-2">
          <Flask size={12} weight="fill" className="text-[#C5050C]" />
          <span className="text-[10px] font-semibold text-[#C5050C] uppercase tracking-widest">
            {product.category}
          </span>
        </div>

        <h3
          className="text-base font-bold text-[#111111] mb-1 leading-tight"
          style={{ fontFamily: "var(--font-outfit)" }}
        >
          {product.name}
        </h3>
        <p className="text-xs text-[#888888] mb-3 font-medium">{product.mechanism}</p>
        <p className="text-sm text-[#555555] leading-relaxed mb-4 flex-1 line-clamp-3">
          {product.tagline}
        </p>

        {/* Variants */}
        {product.variants.length > 1 && (
          <div className="flex gap-2 flex-wrap mb-4">
            {product.variants.map((v, i) => (
              <button
                key={v.dose}
                onClick={() => setSelectedVariant(i)}
                className={`text-xs font-semibold px-3 py-1.5 rounded-md border transition-all duration-150 ${
                  selectedVariant === i
                    ? "bg-[#C5050C] text-white border-[#C5050C]"
                    : "text-[#444444] border-[#E0E0E0] hover:border-[#C5050C]/40"
                }`}
              >
                {v.dose}
              </button>
            ))}
          </div>
        )}

        {/* Price + CTA */}
        <div className="flex items-center justify-between gap-3 mt-auto">
          <div>
            <span className="text-xl font-bold text-[#111111]">${variant.price}</span>
            <span className="text-xs text-[#888888] ml-1">/ {variant.dose}</span>
          </div>
          <motion.button
            onClick={handleAdd}
            disabled={!product.inStock}
            whileTap={product.inStock ? { scale: 0.95 } : {}}
            className={`flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-lg transition-all duration-200 ${
              added
                ? "bg-green-600 text-white"
                : product.inStock
                ? "bg-[#C5050C] hover:bg-[#9B0409] text-white"
                : "bg-[#F0F0F0] text-[#999999] cursor-not-allowed"
            }`}
          >
            {added ? (
              <>
                <CheckCircle size={14} weight="fill" />
                Added
              </>
            ) : (
              <>
                <ShoppingCart size={14} weight="bold" />
                Add to Cart
              </>
            )}
          </motion.button>
        </div>

        {/* COA link */}
        {product.coaAvailable && (
          <a
            href={`/coa#${product.id}`}
            className="flex items-center gap-1 mt-3 text-xs text-[#888888] hover:text-[#C5050C] transition-colors"
          >
            <CheckCircle size={12} weight="fill" className="text-green-500" />
            <span>COA Available</span>
            <ArrowRight size={10} className="ml-auto" />
          </a>
        )}
      </div>
    </motion.div>
  );
}
