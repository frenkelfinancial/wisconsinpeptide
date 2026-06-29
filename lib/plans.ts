export type PlanFeature = {
  text: string;
  included: boolean;
};

export type ManagedPlan = {
  id: string;
  name: string;
  price: number;
  billingNote: string;
  tagline: string;
  peptides: string[];
  highlight?: boolean;
  features: PlanFeature[];
  consultations: string;
  badge?: string;
};

export const managedPlans: ManagedPlan[] = [
  {
    id: "basic",
    name: "Foundation",
    price: 199,
    billingNote: "per month",
    tagline:
      "A complete entry-level protocol. Fully reconstituted and ready to administer. Everything included.",
    peptides: ["Semaglutide or Tirzepatide (your choice)"],
    features: [
      { text: "30-day fully reconstituted peptide supply", included: true },
      { text: "Insulin syringes (30-unit, 31G x 5/16\")", included: true },
      { text: "Alcohol prep swabs (30-pack)", included: true },
      { text: "FDA-compliant sharps disposal container", included: true },
      { text: "1 free consultation per month", included: true },
      { text: "Dose-tracking app access", included: true },
      { text: "Email support (48-hr response)", included: true },
      { text: "Priority phone support", included: false },
      { text: "Dual-peptide stacking protocol", included: false },
      { text: "Quarterly biomarker review guidance", included: false },
      { text: "Custom stacked protocol", included: false },
    ],
    consultations: "1 per month",
  },
  {
    id: "advanced",
    name: "Advanced",
    price: 349,
    billingNote: "per month",
    tagline:
      "A dual-protocol build with a primary GLP-1 plus a recovery or GH peptide for comprehensive research.",
    peptides: [
      "Tirzepatide or Retatrutide (primary)",
      "BPC-157, Ipamorelin, or CJC-1295 (secondary, your choice)",
    ],
    highlight: true,
    badge: "Most Popular",
    features: [
      { text: "30-day dual peptide supply, fully reconstituted", included: true },
      { text: "Insulin syringes (60-unit, 31G x 5/16\")", included: true },
      { text: "Alcohol prep swabs (60-pack)", included: true },
      { text: "FDA-compliant sharps disposal container", included: true },
      { text: "2 free consultations per month", included: true },
      { text: "Dose-tracking app access + progress charts", included: true },
      { text: "Priority email support (24-hr response)", included: true },
      { text: "Priority phone support", included: true },
      { text: "Dual-peptide stacking protocol", included: true },
      { text: "Quarterly biomarker review guidance", included: false },
      { text: "Custom stacked protocol", included: false },
    ],
    consultations: "2 per month",
  },
  {
    id: "elite",
    name: "Elite",
    price: 499,
    billingNote: "per month",
    tagline:
      "A fully custom-stacked protocol designed with our research team. Unlimited access and quarterly lab guidance.",
    peptides: [
      "Retatrutide (primary)",
      "Recovery stack (BPC-157 + TB-500)",
      "GH stack (CJC-1295 + Ipamorelin)",
    ],
    features: [
      { text: "30-day custom triple-stack, fully reconstituted", included: true },
      { text: "Full syringe kit (90-unit, multiple gauges)", included: true },
      { text: "Alcohol prep swabs + tourniquet included", included: true },
      { text: "FDA-compliant sharps disposal container", included: true },
      { text: "Unlimited consultations", included: true },
      { text: "Dose-tracking app + custom schedule builder", included: true },
      { text: "Dedicated support line (same-day response)", included: true },
      { text: "Priority phone support", included: true },
      { text: "Custom stacked protocol (designed with our team)", included: true },
      { text: "Quarterly biomarker review guidance", included: true },
      { text: "Annual protocol review & optimization", included: true },
    ],
    consultations: "Unlimited",
  },
];

export const managedIncludes = [
  {
    icon: "Syringe",
    title: "Needles & Syringes",
    description:
      "Sterile insulin syringes in the correct gauge and length for subcutaneous research administration. Included in every shipment.",
  },
  {
    icon: "FirstAid",
    title: "Alcohol Swabs",
    description:
      "Medical-grade alcohol prep pads for site preparation before each administration session.",
  },
  {
    icon: "Trash",
    title: "Sharps Disposal",
    description:
      "FDA-compliant sharps container included with every plan. Safe, compliant disposal from day one.",
  },
  {
    icon: "ChatCircle",
    title: "Free Consultations",
    description:
      "Scheduled consultations with our research support team to review your protocol and answer questions.",
  },
  {
    icon: "ChartLine",
    title: "Dose Tracking",
    description:
      "Access to our proprietary dose-tracking platform. Log, monitor, and visualize your research protocol over time.",
  },
  {
    icon: "Flask",
    title: "Fully Reconstituted",
    description:
      "Peptides arrive pre-mixed in bacteriostatic water - no BAC water, no math, no measuring. Research-ready from delivery.",
  },
];
