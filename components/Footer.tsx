import Link from "next/link";
import Image from "next/image";
import { EnvelopeSimple, MapPin } from "@phosphor-icons/react/dist/ssr";

const footerLinks = {
  Products: [
    { label: "Weight Management", href: "/products?cat=Weight+Management" },
    { label: "Recovery & Healing", href: "/products?cat=Recovery+%26+Healing" },
    { label: "Growth Hormone", href: "/products?cat=Growth+Hormone" },
    { label: "Longevity & Metabolic", href: "/products?cat=Longevity+%26+Metabolic" },
    { label: "Cognitive", href: "/products?cat=Cognitive" },
    { label: "Sexual Health", href: "/products?cat=Sexual+Health" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Managed Plans", href: "/managed" },
    { label: "Calculator", href: "/calculator" },
    { label: "Certificate of Analysis", href: "/coa" },
    { label: "Contact", href: "/about#contact" },
  ],
  Legal: [
    { label: "Research Use Only", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Privacy Policy", href: "#" },
    { label: "Shipping Policy", href: "#" },
    { label: "Refund Policy", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-white mt-0">
      {/* Disclaimer band */}
      <div className="border-b border-white/10 bg-[#C5050C]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-xs text-white/70 leading-relaxed text-center">
            <strong className="text-white">IMPORTANT DISCLAIMER:</strong> All products sold by Wisconsin Peptides are
            intended strictly for in-vitro scientific research purposes only. These products are not
            approved by the FDA and are not intended for human or veterinary therapeutic use,
            diagnosis, treatment, or cure of any condition or disease. They must not be ingested,
            injected into humans or animals, or used for any clinical purpose. You must be 18 years
            or older to purchase. By purchasing, you confirm your intent is research only.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shrink-0 overflow-hidden">
                <Image
                  src="/wipeptidelogo.png"
                  alt=""
                  width={40}
                  height={40}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="leading-none">
                <span
                  className="font-bold text-white text-sm"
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
            <p className="text-sm text-white/60 leading-relaxed mb-5 max-w-[280px]">
              Third-party verified, research-grade peptides supplied to the scientific community.
              Purity documented. Quality guaranteed.
            </p>
            <div className="flex flex-col gap-2 text-sm text-white/50">
              <div className="flex items-center gap-2">
                <MapPin size={14} weight="fill" className="text-[#C5050C] shrink-0" />
                <span>Madison, Wisconsin, USA</span>
              </div>
              <div className="flex items-center gap-2">
                <EnvelopeSimple size={14} weight="fill" className="text-[#C5050C] shrink-0" />
                <span>research@wisconsinpeptides.com</span>
              </div>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4
                className="text-white font-semibold text-sm mb-4"
                style={{ fontFamily: "var(--font-outfit)" }}
              >
                {section}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/50 hover:text-white transition-colors duration-150"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/30">
            &copy; {new Date().getFullYear()} Wisconsin Peptides LLC. All rights reserved.
          </p>
          <p className="text-xs text-white/30">
            For Research Use Only. Not for Human Consumption.
          </p>
        </div>
      </div>
    </footer>
  );
}
