"use client";

import Link from "next/link";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import {
  ArrowRight,
  Flask,
  Certificate,
  ShieldCheck,
  Microscope,
  CheckCircle,
  Star,
  Truck,
  TestTube,
  Calculator,
} from "@phosphor-icons/react";
import ProductCard from "@/components/ProductCard";
import { getPopularProducts } from "@/lib/products";

const popularProducts = getPopularProducts();

const trustBadges = [
  { icon: <Certificate size={18} weight="fill" />, label: "COA Verified" },
  { icon: <ShieldCheck size={18} weight="fill" />, label: "99%+ Purity" },
  { icon: <Microscope size={18} weight="fill" />, label: "Third-Party Tested" },
  { icon: <Truck size={18} weight="fill" />, label: "USA Sourced" },
  { icon: <TestTube size={18} weight="fill" />, label: "Research Grade" },
];

const categories = [
  {
    name: "Weight Management",
    description: "GLP-1, GIP & glucagon agonists for metabolic research",
    href: "/products?cat=Weight+Management",
    count: 4,
  },
  {
    name: "Recovery & Healing",
    description: "BPC-157, TB-500 & tissue repair peptides",
    href: "/products?cat=Recovery+%26+Healing",
    count: 4,
  },
  {
    name: "Growth Hormone",
    description: "GHRH analogs & GH secretagogues",
    href: "/products?cat=Growth+Hormone",
    count: 4,
  },
  {
    name: "Longevity & Metabolic",
    description: "Mitochondrial peptides & cellular energy research",
    href: "/products?cat=Longevity+%26+Metabolic",
    count: 4,
  },
  {
    name: "Cognitive",
    description: "Nootropic peptides for neural research",
    href: "/products?cat=Cognitive",
    count: 2,
  },
  {
    name: "Sexual Health",
    description: "Melanocortin agonists for libido research",
    href: "/products?cat=Sexual+Health",
    count: 2,
  },
];

const whyUs = [
  {
    icon: <Certificate size={24} weight="fill" className="text-[#C5050C]" />,
    title: "Certificate of Analysis on Every Batch",
    body: "Every product is third-party tested and comes with a downloadable COA. No batch ships without a passing purity result.",
  },
  {
    icon: <Flask size={24} weight="fill" className="text-[#C5050C]" />,
    title: "Research-Grade Purity",
    body: "All peptides are synthesized to 99%+ purity using HPLC-MS verification. Our quality standards exceed industry norms.",
  },
  {
    icon: <ShieldCheck size={24} weight="fill" className="text-[#C5050C]" />,
    title: "Full Transparency",
    body: "We publish complete testing data, synthesis methods, and supplier information. No guesswork for your research.",
  },
  {
    icon: <Truck size={24} weight="fill" className="text-[#C5050C]" />,
    title: "Discreet & Fast Shipping",
    body: "Orders ship within 24 hours in unmarked packaging with temperature-stable packing for peptide integrity.",
  },
];

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const fadeUpItem = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
  },
};

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function TrustBar() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section className="bg-[#111111] py-4 border-t border-white/5" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="flex items-center justify-center flex-wrap gap-6 lg:gap-12"
        >
          {trustBadges.map((badge) => (
            <motion.div
              key={badge.label}
              variants={fadeUpItem}
              whileHover={{ scale: 1.06 }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="flex items-center gap-2 text-white/80 cursor-default"
            >
              <span className="text-[#C5050C]">{badge.icon}</span>
              <span className="text-xs font-semibold uppercase tracking-wide whitespace-nowrap">
                {badge.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="min-h-[100dvh] relative flex items-center bg-white overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute right-0 top-0 w-1/2 h-full bg-[#F6F6F6]" />
          <div className="absolute right-[50%] top-0 w-px h-full bg-[#E0E0E0]" />
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 right-8 w-64 h-64 bg-[#C5050C]/5 rounded-full blur-3xl"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="inline-flex items-center gap-2 bg-[#C5050C]/8 border border-[#C5050C]/20 rounded-full px-4 py-1.5 mb-6">
                  <Flask size={13} weight="fill" className="text-[#C5050C]" />
                  <span className="text-xs font-semibold text-[#C5050C] uppercase tracking-widest">
                    Research Use Only
                  </span>
                </div>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="text-5xl lg:text-6xl font-bold text-[#111111] leading-[1.05] mb-6"
                style={{ fontFamily: "var(--font-outfit)", textWrap: "balance" }}
              >
                Research-Grade
                <br />
                <span className="text-[#C5050C]">Peptides.</span>
                <br />
                Third-Party Verified.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="text-lg text-[#555555] leading-relaxed mb-8 max-w-[52ch]"
              >
                Wisconsin Peptides supplies 99%+ purity peptides with a Certificate of Analysis on
                every batch. Trusted by researchers across the country.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap gap-3"
              >
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 bg-[#C5050C] hover:bg-[#9B0409] text-white font-semibold px-6 py-3.5 rounded-lg transition-all duration-200 active:scale-[0.98] shadow-sm hover:shadow-md"
                >
                  Browse Products
                  <ArrowRight size={16} weight="bold" />
                </Link>
                <Link
                  href="/managed"
                  className="inline-flex items-center gap-2 border border-[#E0E0E0] hover:border-[#C5050C]/40 text-[#333333] hover:text-[#C5050C] font-semibold px-6 py-3.5 rounded-lg transition-all duration-200"
                >
                  Managed Plans
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.38, duration: 0.5 }}
                className="flex flex-col gap-2 mt-8"
              >
                {[
                  "All peptides come with downloadable COA",
                  "Minimum 99% purity, HPLC-MS verified",
                  "Ships within 24 hours of order",
                ].map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 + i * 0.08, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-center gap-2.5"
                  >
                    <CheckCircle size={15} weight="fill" className="text-[#C5050C] shrink-0" />
                    <span className="text-sm text-[#555555]">{item}</span>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96, x: 20 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://picsum.photos/seed/peptide-lab-wisconsin/800/600"
                  alt="Research laboratory"
                  className="w-full h-[420px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/60 to-transparent" />

                {/* Floating stats badge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur rounded-xl p-4 flex items-center gap-4 shadow-lg"
                >
                  <div className="w-10 h-10 bg-[#C5050C] rounded-lg flex items-center justify-center shrink-0">
                    <Certificate size={20} weight="fill" className="text-white" />
                  </div>
                  <div>
                    <p className="text-xs text-[#888888] font-medium">Batch Testing Standard</p>
                    <p className="text-sm font-bold text-[#111111]">
                      99%+ Purity — Every Single Vial
                    </p>
                  </div>
                  <Star size={18} weight="fill" className="text-yellow-400 ml-auto shrink-0" />
                </motion.div>
              </div>

              {/* Decorative accent */}
              <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-[#C5050C]/20 rounded-2xl -z-10" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-[#C5050C]/8 rounded-xl -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <TrustBar />

      {/* Categories */}
      <section className="py-20 bg-[#F6F6F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="mb-12">
            <h2
              className="text-3xl lg:text-4xl font-bold text-[#111111] mb-3"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Research Categories
            </h2>
            <p className="text-[#666666] text-base max-w-[50ch]">
              20+ peptides organized by mechanism and research application.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat, i) => (
              <FadeIn key={cat.name} delay={i * 0.06}>
                <motion.div
                  whileHover={{ y: -4, boxShadow: "0 12px 40px rgba(197, 5, 12, 0.1)" }}
                  transition={{ type: "spring", stiffness: 380, damping: 22 }}
                  className="rounded-xl h-full"
                >
                  <Link
                    href={cat.href}
                    className="block bg-white border border-[#E0E0E0] rounded-xl p-6 hover:border-[#C5050C]/40 transition-colors duration-200 group h-full"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-10 h-10 bg-[#C5050C]/8 rounded-lg flex items-center justify-center group-hover:bg-[#C5050C]/14 transition-colors duration-200">
                        <Flask size={18} weight="fill" className="text-[#C5050C]" />
                      </div>
                      <span className="text-xs font-medium text-[#888888] bg-[#F6F6F6] px-2 py-1 rounded">
                        {cat.count} products
                      </span>
                    </div>
                    <h3
                      className="font-bold text-[#111111] mb-1.5 group-hover:text-[#C5050C] transition-colors"
                      style={{ fontFamily: "var(--font-outfit)" }}
                    >
                      {cat.name}
                    </h3>
                    <p className="text-sm text-[#666666] leading-relaxed">{cat.description}</p>
                    <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-[#C5050C] opacity-0 group-hover:opacity-100 transition-opacity">
                      View Products <ArrowRight size={12} weight="bold" />
                    </div>
                  </Link>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex items-end justify-between mb-12">
            <div>
              <h2
                className="text-3xl lg:text-4xl font-bold text-[#111111] mb-2"
                style={{ fontFamily: "var(--font-outfit)" }}
              >
                Popular Products
              </h2>
              <p className="text-[#666666] text-base">Most researched peptides in our catalog.</p>
            </div>
            <Link
              href="/products"
              className="hidden sm:flex items-center gap-2 text-sm font-semibold text-[#C5050C] hover:underline underline-offset-4"
            >
              View All <ArrowRight size={14} weight="bold" />
            </Link>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#C5050C]"
            >
              View All Products <ArrowRight size={14} weight="bold" />
            </Link>
          </div>
        </div>
      </section>

      {/* Calculator CTA banner */}
      <section className="py-14 bg-[#F6F6F6] border-y border-[#E0E0E0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-white rounded-2xl border border-[#E0E0E0] p-8 shadow-sm">
              <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-[#C5050C]/8 border border-[#C5050C]/20 rounded-xl flex items-center justify-center shrink-0">
                  <Calculator size={28} weight="fill" className="text-[#C5050C]" />
                </div>
                <div>
                  <h3
                    className="text-xl font-bold text-[#111111] mb-1"
                    style={{ fontFamily: "var(--font-outfit)" }}
                  >
                    Peptide Dosage Calculator
                  </h3>
                  <p className="text-sm text-[#666666] max-w-[48ch]">
                    Calculate draw units, concentrations, and doses per vial. Supports multiple
                    peptides, BAC water volumes, and unit conversion.
                  </p>
                </div>
              </div>
              <Link
                href="/calculator"
                className="inline-flex items-center gap-2 bg-[#C5050C] hover:bg-[#9B0409] text-white font-semibold px-6 py-3 rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 shadow-sm hover:shadow"
              >
                Open Calculator
                <ArrowRight size={16} weight="bold" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Managed Plans CTA */}
      <section className="py-20 bg-[#111111] relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-1/4 w-96 h-96 bg-[#C5050C]/8 rounded-full blur-3xl"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <h2
                className="text-3xl lg:text-4xl font-bold text-white mb-4 leading-tight"
                style={{ fontFamily: "var(--font-outfit)", textWrap: "balance" }}
              >
                Pre-Mixed. Ready to Use.
                <br />
                <span className="text-[#C5050C]">Fully Managed.</span>
              </h2>
              <p className="text-white/60 text-base leading-relaxed mb-8 max-w-[50ch]">
                Our managed plans deliver fully prepared peptide protocols with needles, swabs,
                sharps disposal, free consultations, and dose tracking. From $199/month.
              </p>
              <Link
                href="/managed"
                className="inline-flex items-center gap-2 bg-[#C5050C] hover:bg-[#E8171D] text-white font-semibold px-6 py-3.5 rounded-lg transition-colors duration-200"
              >
                View Managed Plans
                <ArrowRight size={16} weight="bold" />
              </Link>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  ["Needles & Syringes", "Sterile, research-ready syringes in every shipment"],
                  ["Alcohol Swabs", "Medical-grade prep pads for site preparation"],
                  ["Sharps Disposal", "FDA-compliant sharps container included"],
                  ["Free Consultations", "Monthly check-ins with our research team"],
                  ["Dose Tracking", "App access to log and monitor your protocol"],
                  ["Fully Reconstituted", "Arrives mixed and ready — no BAC water needed"],
                ].map(([title, desc], i) => (
                  <motion.div
                    key={title}
                    whileHover={{ backgroundColor: "rgba(255,255,255,0.08)" }}
                    transition={{ duration: 0.2 }}
                    className="bg-white/5 border border-white/10 rounded-xl p-4"
                  >
                    <p className="text-sm font-bold text-white mb-1">{title}</p>
                    <p className="text-xs text-white/50 leading-relaxed">{desc}</p>
                  </motion.div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="mb-14">
            <h2
              className="text-3xl lg:text-4xl font-bold text-[#111111] mb-3"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Why Wisconsin Peptides
            </h2>
            <p className="text-[#666666] text-base max-w-[50ch]">
              Research-grade quality is not optional.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {whyUs.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -3, boxShadow: "0 8px 32px rgba(0,0,0,0.08)" }}
                  transition={{ type: "spring", stiffness: 380, damping: 22 }}
                  className="flex gap-5 p-6 bg-[#F6F6F6] rounded-xl border border-[#E0E0E0] h-full"
                >
                  <div className="w-11 h-11 bg-white border border-[#E0E0E0] rounded-lg flex items-center justify-center shrink-0 shadow-sm">
                    {item.icon}
                  </div>
                  <div>
                    <h3
                      className="font-bold text-[#111111] mb-1.5"
                      style={{ fontFamily: "var(--font-outfit)" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#666666] leading-relaxed">{item.body}</p>
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer footer section */}
      <section className="bg-[#F6F6F6] border-t border-[#E0E0E0] py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Flask size={28} weight="fill" className="text-[#C5050C] mx-auto mb-3" />
          <h3
            className="text-lg font-bold text-[#111111] mb-3"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            For Research Use Only
          </h3>
          <p className="text-sm text-[#666666] leading-relaxed max-w-[65ch] mx-auto">
            All products offered by Wisconsin Peptides are intended strictly for in-vitro scientific
            research. They are not approved by the FDA for human or veterinary therapeutic use and
            must not be administered to humans or animals. These products are not dietary
            supplements, drugs, or medical devices. You must be 18 years or older to purchase.
          </p>
        </div>
      </section>
    </>
  );
}
