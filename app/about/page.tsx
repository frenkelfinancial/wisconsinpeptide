"use client";

import { motion } from "motion/react";
import Link from "next/link";
import {
  Flask,
  Certificate,
  ShieldCheck,
  Users,
  Microscope,
  ArrowRight,
  MapPin,
  EnvelopeSimple,
} from "@phosphor-icons/react";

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
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const team = [
  {
    name: "Dr. Marcus Reiley",
    role: "Head of Research & Quality",
    bio: "PhD in Biochemistry from UW-Madison. 12+ years in peptide synthesis and quality assurance. Oversees all batch testing protocols.",
    image: "https://picsum.photos/seed/team-marcus/200/200",
  },
  {
    name: "Erin Vanderbilt",
    role: "Research Support Coordinator",
    bio: "MS in Pharmacology. Leads our researcher consultation program and manages protocol documentation for managed plan subscribers.",
    image: "https://picsum.photos/seed/team-erin/200/200",
  },
  {
    name: "James Kowalski",
    role: "Operations & Fulfillment Director",
    bio: "10+ years in pharmaceutical logistics. Ensures temperature-compliant storage and same-day shipping for all orders.",
    image: "https://picsum.photos/seed/team-james/200/200",
  },
];

const values = [
  {
    icon: <Certificate size={22} weight="fill" className="text-[#C5050C]" />,
    title: "Transparency",
    body: "Every batch gets a public COA. No exceptions. We publish what the labs find - good or bad - because researchers deserve accurate data.",
  },
  {
    icon: <Flask size={22} weight="fill" className="text-[#C5050C]" />,
    title: "Purity Without Compromise",
    body: "We set our minimum purity bar at 99%. Industry average is 95-98%. Our researchers asked for more, so we built for more.",
  },
  {
    icon: <ShieldCheck size={22} weight="fill" className="text-[#C5050C]" />,
    title: "Research Integrity",
    body: "We exist to support legitimate science. Every product we supply is for in-vitro research only. We take that responsibility seriously.",
  },
  {
    icon: <Users size={22} weight="fill" className="text-[#C5050C]" />,
    title: "Researcher-First",
    body: "Our support team includes people with actual research backgrounds. We speak your language and understand your protocols.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Header */}
      <section className="bg-[#111111] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex items-center gap-2 mb-3">
              <Flask size={16} weight="fill" className="text-[#C5050C]" />
              <span className="text-xs font-semibold text-[#C5050C] uppercase tracking-widest">
                Our Story
              </span>
            </div>
            <h1
              className="text-3xl lg:text-4xl font-bold text-white mb-4"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              About Wisconsin Peptides
            </h1>
            <p className="text-white/60 text-base max-w-[55ch] leading-relaxed">
              Founded by researchers, built for researchers. We are a Wisconsin-based peptide
              supplier committed to quality, transparency, and the integrity of scientific research.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <h2
                className="text-2xl lg:text-3xl font-bold text-[#111111] mb-5"
                style={{ fontFamily: "var(--font-outfit)" }}
              >
                Why We Started
              </h2>
              <div className="flex flex-col gap-4 text-[#555555] text-base leading-relaxed">
                <p>
                  Wisconsin Peptides was founded in Madison, Wisconsin by a team of researchers who
                  were frustrated with the inconsistent quality and lack of transparency in the
                  peptide supply market. Impure compounds compromise research data. Unreliable
                  suppliers compromise entire study timelines.
                </p>
                <p>
                  We built Wisconsin Peptides around one principle: every researcher deserves to
                  know exactly what is in their vial before they open it. That is why we publish a
                  Certificate of Analysis for every batch, tested by an independent third-party lab,
                  before it ships.
                </p>
                <p>
                  Today, we supply 20+ research-grade peptides to investigators across the country.
                  Everything we do is for in-vitro scientific research. Not for human use. Not for
                  therapeutic applications. Pure research - done right.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-xl">
                <img
                  src="https://picsum.photos/seed/wisconsin-lab-about/800/550"
                  alt="Wisconsin Peptides laboratory"
                  className="w-full h-[380px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/50 to-transparent" />
                <div className="absolute bottom-5 left-5 bg-white/95 backdrop-blur rounded-xl p-4 shadow-lg">
                  <div className="flex items-center gap-3">
                    <MapPin size={16} weight="fill" className="text-[#C5050C]" />
                    <div>
                      <p className="text-xs text-[#888888]">Headquartered in</p>
                      <p className="text-sm font-bold text-[#111111]">Madison, Wisconsin</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-[#F6F6F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="mb-10">
            <h2
              className="text-2xl lg:text-3xl font-bold text-[#111111] mb-2"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              What We Stand For
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {values.map((val, i) => (
              <FadeIn key={val.title} delay={i * 0.07}>
                <div className="bg-white border border-[#E0E0E0] rounded-xl p-6 flex gap-5">
                  <div className="w-10 h-10 bg-[#C5050C]/8 rounded-lg flex items-center justify-center shrink-0">
                    {val.icon}
                  </div>
                  <div>
                    <h3
                      className="font-bold text-[#111111] mb-1.5"
                      style={{ fontFamily: "var(--font-outfit)" }}
                    >
                      {val.title}
                    </h3>
                    <p className="text-sm text-[#666666] leading-relaxed">{val.body}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Quality process */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="mb-12">
            <h2
              className="text-2xl lg:text-3xl font-bold text-[#111111] mb-2"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Our Quality Process
            </h2>
            <p className="text-[#666666] text-sm max-w-[50ch]">
              Every vial passes through a multi-step verification chain before reaching you.
            </p>
          </FadeIn>

          <div className="relative">
            {/* Connecting line (desktop) */}
            <div className="hidden lg:block absolute top-7 left-0 right-0 h-px bg-[#E0E0E0] z-0" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 relative z-10">
              {[
                { n: "01", title: "Sourcing", desc: "Peptides sourced from GMP-certified synthesis labs only." },
                { n: "02", title: "Receipt", desc: "Each batch logged, sealed, and stored at -20C on arrival." },
                { n: "03", title: "Lab Testing", desc: "Sent to independent third-party lab for HPLC-MS analysis." },
                { n: "04", title: "COA Review", desc: "Results reviewed by our QA team. Any batch below 99% is rejected." },
                { n: "05", title: "Ship", desc: "Approved batches packaged with COA and cold-shipped within 24 hours." },
              ].map((step, i) => (
                <FadeIn key={step.n} delay={i * 0.07}>
                  <div className="flex flex-col items-center text-center">
                    <div className="w-14 h-14 bg-[#C5050C] text-white rounded-full flex items-center justify-center font-bold text-sm mb-4 shadow-md">
                      {step.n}
                    </div>
                    <h3
                      className="font-bold text-[#111111] mb-1.5 text-sm"
                      style={{ fontFamily: "var(--font-outfit)" }}
                    >
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#666666] leading-relaxed">{step.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="mb-10">
            <h2
              className="text-2xl lg:text-3xl font-bold text-white mb-2"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Our Team
            </h2>
            <p className="text-white/50 text-sm max-w-[45ch]">
              Researchers, scientists, and logistics professionals dedicated to quality.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <FadeIn key={member.name} delay={i * 0.08}>
                <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-44 object-cover object-center"
                  />
                  <div className="p-5">
                    <h3
                      className="font-bold text-white mb-0.5"
                      style={{ fontFamily: "var(--font-outfit)" }}
                    >
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-[#C5050C] mb-3 uppercase tracking-wide">
                      {member.role}
                    </p>
                    <p className="text-xs text-white/50 leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <FadeIn>
            <Microscope size={36} weight="fill" className="text-[#C5050C] mx-auto mb-4" />
            <h2
              className="text-2xl lg:text-3xl font-bold text-[#111111] mb-3"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Get in Touch
            </h2>
            <p className="text-[#666666] text-base leading-relaxed mb-8 max-w-[45ch] mx-auto">
              Questions about our products, quality standards, or managed plans? Our research team
              responds within 24 hours.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <div className="flex items-center gap-2 text-sm text-[#555555] justify-center">
                <EnvelopeSimple size={16} weight="fill" className="text-[#C5050C]" />
                research@wisconsinpeptides.com
              </div>
              <div className="flex items-center gap-2 text-sm text-[#555555] justify-center">
                <MapPin size={16} weight="fill" className="text-[#C5050C]" />
                Madison, Wisconsin, USA
              </div>
            </div>

            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-[#C5050C] hover:bg-[#9B0409] text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
              >
                Browse Products
                <ArrowRight size={15} weight="bold" />
              </Link>
              <Link
                href="/managed"
                className="inline-flex items-center gap-2 border border-[#E0E0E0] hover:border-[#C5050C]/40 text-[#333333] hover:text-[#C5050C] font-semibold px-6 py-3 rounded-lg transition-all duration-200"
              >
                View Managed Plans
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
