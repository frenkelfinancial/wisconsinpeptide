"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { List, X } from "@phosphor-icons/react";

const navLinks = [
  { href: "/products", label: "Products" },
  { href: "/managed", label: "Managed Plans" },
  { href: "/calculator", label: "Calculator" },
  { href: "/coa", label: "COA" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-sm border-b border-[#E0E0E0]"
          : "bg-white border-b border-[#E0E0E0]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <Image
              src="/wipeptidelogo.png"
              alt=""
              width={40}
              height={40}
              className="h-9 w-9 object-contain flex-shrink-0"
              priority
            />
            <div className="leading-none">
              <span
                className="font-bold text-[#111111] text-sm"
                style={{ fontFamily: "var(--font-outfit)" }}
              >
                Wisconsin
              </span>
              <br />
              <span
                className="font-semibold text-[#C5050C] text-xs tracking-wide"
                style={{ fontFamily: "var(--font-outfit)" }}
              >
                PEPTIDES
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-0.5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 rounded-md text-sm font-medium transition-colors duration-150 ${
                  pathname === link.href
                    ? "text-[#C5050C]"
                    : "text-[#444444] hover:text-[#111111] hover:bg-[#F6F6F6]"
                }`}
              >
                {link.label}
                {pathname === link.href && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute bottom-0.5 left-3 right-3 h-0.5 bg-[#C5050C] rounded-full"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/products"
              className="bg-[#C5050C] hover:bg-[#9B0409] text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-150 active:scale-[0.97] shadow-sm hover:shadow"
            >
              Shop Now
            </Link>
          </div>

          {/* Mobile burger */}
          <button
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden p-2 rounded-md text-[#444444] hover:bg-[#F6F6F6] transition-colors"
            aria-label="Toggle menu"
          >
            <AnimatePresence mode="wait" initial={false}>
              {mobileOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="block"
                >
                  <X size={22} weight="bold" />
                </motion.span>
              ) : (
                <motion.span
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="block"
                >
                  <List size={22} weight="bold" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-[#E0E0E0] md:hidden"
          >
            <div className="bg-white px-4 pt-3 pb-5 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-3 rounded-md text-sm font-medium transition-colors ${
                    pathname === link.href
                      ? "text-[#C5050C] bg-red-50"
                      : "text-[#444444] hover:bg-[#F6F6F6]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/products"
                className="mt-2 bg-[#C5050C] text-white text-sm font-semibold px-4 py-3 rounded-lg text-center"
              >
                Shop Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
