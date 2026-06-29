"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  CheckCircle,
  XCircle,
  Flask,
  ArrowRight,
  ChatCircle,
  ChartLine,
  Syringe,
  Trash,
  FirstAid,
  Package,
  Plus,
  Minus,
} from "@phosphor-icons/react";
import { managedPlans, managedIncludes } from "@/lib/plans";

const iconMap: Record<string, React.ReactNode> = {
  Syringe: <Syringe size={24} weight="fill" className="text-[#C5050C]" />,
  FirstAid: <FirstAid size={24} weight="fill" className="text-[#C5050C]" />,
  Trash: <Trash size={24} weight="fill" className="text-[#C5050C]" />,
  ChatCircle: <ChatCircle size={24} weight="fill" className="text-[#C5050C]" />,
  ChartLine: <ChartLine size={24} weight="fill" className="text-[#C5050C]" />,
  Flask: <Flask size={24} weight="fill" className="text-[#C5050C]" />,
};

const faqs = [
  {
    q: "What does 'fully reconstituted' mean?",
    a: "Normally, research peptides arrive as freeze-dried powder in a vial. Reconstitution means adding bacteriostatic water to the vial to create an injectable solution. Our managed plans do this preparation step for you before shipment, so your research protocol is ready to begin immediately upon delivery.",
  },
  {
    q: "Are these plans for human use?",
    a: "No. All managed plans from Wisconsin Peptides are intended strictly for in-vitro scientific research. The peptides supplied are not FDA-approved for human use and must not be self-administered or used therapeutically. Consultations are informational and research-oriented only.",
  },
  {
    q: "How are the peptides shipped?",
    a: "All managed plan shipments include the reconstituted peptides in sealed vials, syringes, swabs, and a sharps container. Orders ship in temperature-stable cold packing within 24-48 hours of subscription renewal.",
  },
  {
    q: "Can I change my peptide selection?",
    a: "Yes. You can update your peptide selection before each monthly renewal. Contact our research support team at least 5 business days before your billing date to adjust your protocol.",
  },
  {
    q: "What do the consultations cover?",
    a: "Our research consultations are informational sessions where our team discusses your research protocol, answers questions about peptide mechanisms, and helps you structure your dose tracking. They are educational in nature and do not constitute medical advice.",
  },
  {
    q: "Can I cancel my subscription?",
    a: "Yes. You can cancel your managed plan at any time before the next billing cycle. No cancellation fees.",
  },
];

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

export default function ManagedPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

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
              <Package size={16} weight="fill" className="text-[#C5050C]" />
              <span className="text-xs font-semibold text-[#C5050C] uppercase tracking-widest">
                Monthly Managed Plans
              </span>
            </div>
            <h1
              className="text-3xl lg:text-4xl font-bold text-white mb-4"
              style={{ fontFamily: "var(--font-outfit)", textWrap: "balance" }}
            >
              Complete Protocols.
              <br />
              <span className="text-[#C5050C]">Fully Managed.</span>
            </h1>
            <p className="text-white/60 text-base max-w-[55ch] leading-relaxed">
              Skip the reconstitution. Our managed plans deliver research-ready peptide protocols
              with all supplies included. For research use only.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Disclaimer */}
      <div className="bg-[#C5050C]/8 border-b border-[#C5050C]/20 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs text-[#C5050C] font-semibold text-center">
            All managed plans are for in-vitro scientific research only. Not for human therapeutic
            use or self-administration.
          </p>
        </div>
      </div>

      {/* What's included */}
      <section className="py-16 bg-[#F6F6F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="mb-10">
            <h2
              className="text-2xl lg:text-3xl font-bold text-[#111111] mb-2"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Every Plan Includes
            </h2>
            <p className="text-[#666666] text-sm">
              No separate purchases. Everything your research protocol needs, delivered monthly.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {managedIncludes.map((item, i) => (
              <FadeIn key={item.title} delay={i * 0.06}>
                <div className="bg-white border border-[#E0E0E0] rounded-xl p-5 flex gap-4">
                  <div className="w-10 h-10 bg-[#C5050C]/8 rounded-lg flex items-center justify-center shrink-0">
                    {iconMap[item.icon] ?? <Flask size={20} weight="fill" className="text-[#C5050C]" />}
                  </div>
                  <div>
                    <h3
                      className="font-bold text-[#111111] mb-1 text-sm"
                      style={{ fontFamily: "var(--font-outfit)" }}
                    >
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#666666] leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="mb-12 text-center">
            <h2
              className="text-3xl lg:text-4xl font-bold text-[#111111] mb-3"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Choose Your Plan
            </h2>
            <p className="text-[#666666] text-base max-w-[45ch] mx-auto">
              Select the tier that matches your research scope. Cancel any time.
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {managedPlans.map((plan, i) => (
              <FadeIn key={plan.id} delay={i * 0.08}>
                <div
                  className={`rounded-2xl border overflow-hidden flex flex-col ${
                    plan.highlight
                      ? "border-[#C5050C] shadow-xl shadow-[#C5050C]/10"
                      : "border-[#E0E0E0]"
                  }`}
                >
                  {/* Plan header */}
                  <div
                    className={`p-6 ${
                      plan.highlight ? "bg-[#C5050C] text-white" : "bg-[#F6F6F6] text-[#111111]"
                    }`}
                  >
                    {plan.badge && (
                      <span
                        className={`inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3 ${
                          plan.highlight
                            ? "bg-white/20 text-white"
                            : "bg-[#C5050C] text-white"
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}
                    <h3
                      className={`text-xl font-bold mb-1 ${plan.highlight ? "text-white" : "text-[#111111]"}`}
                      style={{ fontFamily: "var(--font-outfit)" }}
                    >
                      {plan.name}
                    </h3>
                    <div className="flex items-baseline gap-1 mb-3">
                      <span className={`text-4xl font-bold ${plan.highlight ? "text-white" : "text-[#111111]"}`}>
                        ${plan.price}
                      </span>
                      <span className={`text-sm ${plan.highlight ? "text-white/70" : "text-[#888888]"}`}>
                        /{plan.billingNote}
                      </span>
                    </div>
                    <p className={`text-sm leading-relaxed ${plan.highlight ? "text-white/80" : "text-[#666666]"}`}>
                      {plan.tagline}
                    </p>
                  </div>

                  {/* Peptides */}
                  <div className="px-6 pt-5 pb-3 border-b border-[#E0E0E0]">
                    <p className="text-xs font-bold text-[#888888] uppercase tracking-wide mb-2">
                      Includes
                    </p>
                    {plan.peptides.map((p) => (
                      <div key={p} className="flex items-start gap-2 mb-1.5">
                        <Flask size={12} weight="fill" className="text-[#C5050C] mt-0.5 shrink-0" />
                        <span className="text-sm text-[#333333]">{p}</span>
                      </div>
                    ))}
                    <p className="text-xs text-[#888888] mt-2 italic">
                      Consultations: {plan.consultations}
                    </p>
                  </div>

                  {/* Feature list */}
                  <div className="px-6 py-5 flex flex-col gap-2.5 flex-1">
                    {plan.features.map((feat) => (
                      <div key={feat.text} className="flex items-start gap-2.5">
                        {feat.included ? (
                          <CheckCircle
                            size={15}
                            weight="fill"
                            className="text-green-500 mt-0.5 shrink-0"
                          />
                        ) : (
                          <XCircle
                            size={15}
                            weight="fill"
                            className="text-[#CCCCCC] mt-0.5 shrink-0"
                          />
                        )}
                        <span
                          className={`text-sm ${
                            feat.included ? "text-[#333333]" : "text-[#AAAAAA]"
                          }`}
                        >
                          {feat.text}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <div className="px-6 pb-6">
                    <button
                      className={`w-full flex items-center justify-center gap-2 font-semibold py-3 rounded-lg text-sm transition-all duration-200 active:scale-[0.98] ${
                        plan.highlight
                          ? "bg-[#C5050C] hover:bg-[#9B0409] text-white"
                          : "bg-[#111111] hover:bg-[#333333] text-white"
                      }`}
                    >
                      Get Started
                      <ArrowRight size={14} weight="bold" />
                    </button>
                    <p className="text-center text-xs text-[#AAAAAA] mt-2">
                      Cancel anytime. No contract.
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 bg-[#111111]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="mb-12 text-center">
            <h2
              className="text-2xl lg:text-3xl font-bold text-white mb-3"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              How It Works
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: "Select Your Plan",
                desc: "Choose Foundation, Advanced, or Elite based on your research protocol.",
              },
              {
                step: "02",
                title: "Choose Your Peptides",
                desc: "Pick from our catalog. We reconstitute everything before shipping.",
              },
              {
                step: "03",
                title: "Receive Everything",
                desc: "Peptides, needles, swabs, and sharps container arrive at your door.",
              },
              {
                step: "04",
                title: "Track & Consult",
                desc: "Use our dose-tracking app and schedule your monthly consultation.",
              },
            ].map((step, i) => (
              <FadeIn key={step.step} delay={i * 0.08}>
                <div className="text-center">
                  <div className="w-12 h-12 bg-[#C5050C] rounded-full flex items-center justify-center text-white font-bold text-sm mx-auto mb-4">
                    {step.step}
                  </div>
                  <h3
                    className="font-bold text-white mb-2"
                    style={{ fontFamily: "var(--font-outfit)" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-sm text-white/50 leading-relaxed">{step.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn className="mb-10">
            <h2
              className="text-2xl lg:text-3xl font-bold text-[#111111] mb-2"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              Frequently Asked Questions
            </h2>
          </FadeIn>

          <div className="flex flex-col divide-y divide-[#E0E0E0]">
            {faqs.map((faq, i) => (
              <FadeIn key={i} delay={i * 0.04}>
                <div className="py-4">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between gap-4 text-left"
                  >
                    <span
                      className="font-semibold text-[#111111] text-sm"
                      style={{ fontFamily: "var(--font-outfit)" }}
                    >
                      {faq.q}
                    </span>
                    {openFaq === i ? (
                      <Minus size={16} weight="bold" className="text-[#C5050C] shrink-0" />
                    ) : (
                      <Plus size={16} weight="bold" className="text-[#888888] shrink-0" />
                    )}
                  </button>
                  <motion.div
                    initial={false}
                    animate={{ height: openFaq === i ? "auto" : 0, opacity: openFaq === i ? 1 : 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="text-sm text-[#666666] leading-relaxed pt-3">{faq.a}</p>
                  </motion.div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="bg-[#F6F6F6] border-t border-[#E0E0E0] py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-[#E0E0E0] rounded-xl p-6">
            <h3
              className="font-bold text-[#111111] mb-2 flex items-center gap-2 text-sm"
              style={{ fontFamily: "var(--font-outfit)" }}
            >
              <Flask size={14} weight="fill" className="text-[#C5050C]" />
              Important Research Disclaimer - Managed Plans
            </h3>
            <p className="text-sm text-[#666666] leading-relaxed">
              All products included in Wisconsin Peptides managed plans are supplied for in-vitro
              scientific research purposes only. Peptides are not approved by the FDA and are not
              intended for human therapeutic use, self-administration, or treatment of any condition.
              Consultations provided are informational and educational in nature and do not
              constitute medical advice, diagnosis, or treatment recommendations. By subscribing to
              a managed plan, you confirm that you are 18+ years of age and intend to use these
              materials strictly for legitimate research purposes.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
