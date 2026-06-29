export type ProductVariant = {
  dose: string;
  price: number;
};

export type Product = {
  id: string;
  name: string;
  shortName: string;
  category: Category;
  tagline: string;
  mechanism: string;
  researchSummary: string;
  variants: ProductVariant[];
  inStock: boolean;
  popular?: boolean;
  coaAvailable: boolean;
  image: string;
};

export type Category =
  | "Weight Management"
  | "Recovery & Healing"
  | "Growth Hormone"
  | "Longevity & Metabolic"
  | "Cognitive"
  | "Sexual Health";

export const CATEGORIES: Category[] = [
  "Weight Management",
  "Recovery & Healing",
  "Growth Hormone",
  "Longevity & Metabolic",
  "Cognitive",
  "Sexual Health",
];

export const products: Product[] = [
  // ─── Weight Management ───────────────────────────────────────────
  {
    id: "retatrutide",
    name: "Retatrutide",
    shortName: "Retatrutide",
    category: "Weight Management",
    tagline: "Triple receptor agonist - GLP-1, GIP & glucagon",
    mechanism: "GLP-1 / GIP / Glucagon Triple Agonist",
    researchSummary:
      "Retatrutide is a next-generation triple agonist under investigation for its pronounced effects on body weight and adipose tissue reduction. Research subjects in clinical trials have demonstrated significant reductions in body weight compared to dual-agonist compounds. For research use only.",
    variants: [
      { dose: "5mg", price: 149 },
      { dose: "10mg", price: 219 },
    ],
    inStock: true,
    popular: true,
    coaAvailable: true,
    image: "https://picsum.photos/seed/retatrutide-vial/600/400",
  },
  {
    id: "tirzepatide",
    name: "Tirzepatide",
    shortName: "Tirzepatide",
    category: "Weight Management",
    tagline: "Dual GLP-1/GIP agonist (Mounjaro/Zepbound molecule)",
    mechanism: "GLP-1 / GIP Dual Agonist",
    researchSummary:
      "Tirzepatide is a dual glucose-dependent insulinotropic polypeptide (GIP) and GLP-1 receptor agonist studied extensively for glucose control and body weight reduction. Research data has shown substantial reductions in HbA1c and body weight in human trial cohorts. For research use only.",
    variants: [
      { dose: "5mg", price: 119 },
      { dose: "10mg", price: 179 },
      { dose: "15mg", price: 249 },
    ],
    inStock: true,
    popular: true,
    coaAvailable: true,
    image: "https://picsum.photos/seed/tirzepatide-vial/600/400",
  },
  {
    id: "semaglutide",
    name: "Semaglutide",
    shortName: "Semaglutide",
    category: "Weight Management",
    tagline: "GLP-1 receptor agonist (Ozempic/Wegovy molecule)",
    mechanism: "GLP-1 Receptor Agonist",
    researchSummary:
      "Semaglutide is a long-acting GLP-1 receptor agonist widely researched for appetite suppression and body weight reduction. It has been studied in extensive clinical programs demonstrating consistent weight loss and improved cardiometabolic markers in trial subjects. For research use only.",
    variants: [
      { dose: "2mg", price: 89 },
      { dose: "5mg", price: 139 },
      { dose: "10mg", price: 199 },
    ],
    inStock: true,
    popular: true,
    coaAvailable: true,
    image: "https://picsum.photos/seed/semaglutide-vial/600/400",
  },
  {
    id: "cagrilintide",
    name: "Cagrilintide",
    shortName: "Cagrilintide",
    category: "Weight Management",
    tagline: "Long-acting amylin analog - often stacked with semaglutide",
    mechanism: "Amylin Receptor Agonist",
    researchSummary:
      "Cagrilintide is a long-acting amylin analog under investigation for appetite regulation and body weight reduction. In combination studies with semaglutide (CagriSema), subjects have demonstrated additive weight loss effects. For research use only.",
    variants: [
      { dose: "2mg", price: 109 },
      { dose: "5mg", price: 169 },
    ],
    inStock: true,
    coaAvailable: true,
    image: "https://picsum.photos/seed/cagrilintide-vial/600/400",
  },

  // ─── Recovery & Healing ──────────────────────────────────────────
  {
    id: "bpc-157",
    name: "BPC-157",
    shortName: "BPC-157",
    category: "Recovery & Healing",
    tagline: "Body protection compound - tendon, ligament & gut repair",
    mechanism: "Gastric Pentadecapeptide",
    researchSummary:
      "BPC-157 is a synthetic pentadecapeptide derived from a protective gastric protein, studied for its tissue-regenerative properties across tendon, ligament, muscle, and gastrointestinal systems. Preclinical data suggests accelerated wound healing and angiogenic activity. For research use only.",
    variants: [
      { dose: "5mg", price: 59 },
      { dose: "10mg", price: 99 },
    ],
    inStock: true,
    popular: true,
    coaAvailable: true,
    image: "https://picsum.photos/seed/bpc157-vial/600/400",
  },
  {
    id: "tb-500",
    name: "TB-500",
    shortName: "TB-500",
    category: "Recovery & Healing",
    tagline: "Thymosin Beta-4 fragment - recovery & soft-tissue repair",
    mechanism: "Actin-Sequestering Peptide",
    researchSummary:
      "TB-500 is a synthetic analogue of the naturally occurring Thymosin Beta-4 protein fragment, researched for its role in cellular migration, angiogenesis, and soft-tissue repair. Studies suggest it upregulates actin polymerization and promotes endothelial cell proliferation. For research use only.",
    variants: [
      { dose: "5mg", price: 69 },
      { dose: "10mg", price: 119 },
    ],
    inStock: true,
    coaAvailable: true,
    image: "https://picsum.photos/seed/tb500-vial/600/400",
  },
  {
    id: "wolverine",
    name: "BPC-157 + TB-500",
    shortName: "Wolverine Stack",
    category: "Recovery & Healing",
    tagline: "The recovery stack - BPC-157 & TB-500 combined",
    mechanism: "Dual Tissue Repair Complex",
    researchSummary:
      "The Wolverine Stack combines BPC-157 and TB-500 in a single vial, providing complementary mechanisms for comprehensive tissue repair research. Each peptide addresses different pathways in the healing cascade, making this combination a subject of significant research interest. For research use only.",
    variants: [
      { dose: "5mg + 5mg", price: 109 },
      { dose: "10mg + 10mg", price: 189 },
    ],
    inStock: true,
    popular: true,
    coaAvailable: true,
    image: "https://picsum.photos/seed/wolverine-stack/600/400",
  },
  {
    id: "ghk-cu",
    name: "GHK-Cu",
    shortName: "GHK-Cu",
    category: "Recovery & Healing",
    tagline: "Copper tripeptide - collagen synthesis & wound healing",
    mechanism: "Copper-Binding Tripeptide",
    researchSummary:
      "GHK-Cu is a naturally occurring copper-binding tripeptide researched for its effects on collagen synthesis, wound healing, skin remodeling, and hair follicle biology. Studies indicate it upregulates tissue-repair enzymes and exhibits antioxidant properties. For research use only.",
    variants: [
      { dose: "50mg", price: 49 },
      { dose: "100mg", price: 79 },
    ],
    inStock: true,
    coaAvailable: true,
    image: "https://picsum.photos/seed/ghkcu-vial/600/400",
  },

  // ─── Growth Hormone ───────────────────────────────────────────────
  {
    id: "tesamorelin",
    name: "Tesamorelin",
    shortName: "Tesamorelin",
    category: "Growth Hormone",
    tagline: "GHRH analog - reduces visceral fat & raises IGF-1",
    mechanism: "Growth Hormone-Releasing Hormone Analog",
    researchSummary:
      "Tesamorelin is a synthetic GHRH analog researched for its ability to reduce visceral adipose tissue and elevate IGF-1 levels. Clinical investigation has documented significant reductions in trunk fat in study subjects over 26-week periods. For research use only.",
    variants: [
      { dose: "2mg", price: 129 },
      { dose: "5mg", price: 219 },
    ],
    inStock: true,
    coaAvailable: true,
    image: "https://picsum.photos/seed/tesamorelin-vial/600/400",
  },
  {
    id: "ipamorelin",
    name: "Ipamorelin",
    shortName: "Ipamorelin",
    category: "Growth Hormone",
    tagline: "Selective GH secretagogue - clean GH pulse stimulator",
    mechanism: "Ghrelin Receptor Agonist (GHSR)",
    researchSummary:
      "Ipamorelin is a selective growth hormone secretagogue researched for its ability to stimulate pulsatile GH release with minimal effect on cortisol and prolactin. Its high selectivity makes it a valuable research tool for studying the somatotropic axis. For research use only.",
    variants: [
      { dose: "5mg", price: 59 },
      { dose: "10mg", price: 99 },
    ],
    inStock: true,
    coaAvailable: true,
    image: "https://picsum.photos/seed/ipamorelin-vial/600/400",
  },
  {
    id: "cjc-1295",
    name: "CJC-1295",
    shortName: "CJC-1295",
    category: "Growth Hormone",
    tagline: "GHRH analog - synergistic GH release with Ipamorelin",
    mechanism: "Modified GRF(1-29) GHRH Analog",
    researchSummary:
      "CJC-1295 is a long-acting GHRH analog studied for its capacity to raise baseline GH and IGF-1 levels. When paired with Ipamorelin, research subjects demonstrate synergistic GH release through complementary mechanisms. For research use only.",
    variants: [
      { dose: "2mg", price: 79 },
      { dose: "5mg", price: 139 },
    ],
    inStock: true,
    coaAvailable: true,
    image: "https://picsum.photos/seed/cjc1295-vial/600/400",
  },
  {
    id: "sermorelin",
    name: "Sermorelin",
    shortName: "Sermorelin",
    category: "Growth Hormone",
    tagline: "Short-acting GHRH analog - classic GH-axis stimulator",
    mechanism: "GRF(1-29) Amide",
    researchSummary:
      "Sermorelin is the biologically active fragment of endogenous GHRH studied for stimulating pulsatile GH secretion through hypothalamic-pituitary axis mechanisms. Research has documented improvements in sleep architecture and recovery biomarkers in study cohorts. For research use only.",
    variants: [
      { dose: "2mg", price: 69 },
      { dose: "5mg", price: 119 },
    ],
    inStock: true,
    coaAvailable: true,
    image: "https://picsum.photos/seed/sermorelin-vial/600/400",
  },

  // ─── Longevity & Metabolic ────────────────────────────────────────
  {
    id: "mots-c",
    name: "MOTS-c",
    shortName: "MOTS-c",
    category: "Longevity & Metabolic",
    tagline: "Mitochondrial-derived peptide - metabolic regulation",
    mechanism: "Mitochondrial ORF of 12S rRNA Type-C Peptide",
    researchSummary:
      "MOTS-c is a mitochondria-derived peptide encoded in the 12S rRNA gene, researched for its role in metabolic homeostasis, insulin sensitization, and exercise-induced adaptation. Studies suggest it acts as a retrograde mitochondrial signal modulating cellular energy pathways. For research use only.",
    variants: [
      { dose: "5mg", price: 89 },
      { dose: "10mg", price: 149 },
    ],
    inStock: true,
    coaAvailable: true,
    image: "https://picsum.photos/seed/motsc-vial/600/400",
  },
  {
    id: "ss-31",
    name: "SS-31 (Elamipretide)",
    shortName: "SS-31",
    category: "Longevity & Metabolic",
    tagline: "Mitochondria-targeted peptide - cellular energy support",
    mechanism: "Szeto-Schiller Cardiolipin-Targeting Peptide",
    researchSummary:
      "SS-31 (Elamipretide) is an aromatic-cationic tetrapeptide that selectively partitions into the inner mitochondrial membrane, researched for its cardioprotective and mitochondria-stabilizing effects. Clinical data suggests improvements in exercise capacity and mitochondrial function in study subjects. For research use only.",
    variants: [
      { dose: "5mg", price: 99 },
      { dose: "10mg", price: 179 },
    ],
    inStock: true,
    coaAvailable: true,
    image: "https://picsum.photos/seed/ss31-vial/600/400",
  },
  {
    id: "nad-plus",
    name: "NAD+",
    shortName: "NAD+",
    category: "Longevity & Metabolic",
    tagline: "Essential coenzyme - cellular energy & DNA repair",
    mechanism: "Nicotinamide Adenine Dinucleotide",
    researchSummary:
      "NAD+ is a central coenzyme involved in cellular redox reactions, mitochondrial energy production, and sirtuin-mediated DNA repair pathways. Research indicates declining NAD+ levels correlate with metabolic dysfunction, and supplementation studies have documented improvements in energy metabolism biomarkers. For research use only.",
    variants: [
      { dose: "500mg", price: 89 },
      { dose: "1000mg", price: 149 },
    ],
    inStock: true,
    coaAvailable: true,
    image: "https://picsum.photos/seed/nadplus-vial/600/400",
  },
  {
    id: "epithalon",
    name: "Epithalon",
    shortName: "Epithalon",
    category: "Longevity & Metabolic",
    tagline: "Pineal tetrapeptide - telomerase activation & longevity",
    mechanism: "Tetrapeptide (Ala-Glu-Asp-Gly)",
    researchSummary:
      "Epithalon is a synthetic tetrapeptide derived from the pineal gland protein Epithalamin, researched for its effects on telomerase activation, circadian rhythm regulation, and biomarkers associated with cellular aging. Russian longevity research spanning 30+ years documents diverse biological effects. For research use only.",
    variants: [
      { dose: "10mg", price: 59 },
      { dose: "20mg", price: 99 },
    ],
    inStock: true,
    coaAvailable: true,
    image: "https://picsum.photos/seed/epithalon-vial/600/400",
  },

  // ─── Cognitive ───────────────────────────────────────────────────
  {
    id: "semax",
    name: "Semax",
    shortName: "Semax",
    category: "Cognitive",
    tagline: "Nootropic peptide - focus, memory & neuroprotection",
    mechanism: "ACTH(4-7) Pro-Gly-Pro Analog",
    researchSummary:
      "Semax is a synthetic heptapeptide derived from the ACTH sequence, researched for its nootropic and neuroprotective properties. Studies indicate upregulation of BDNF, NGF, and brain-derived factors supporting neuroplasticity and cognitive function in experimental models. For research use only.",
    variants: [
      { dose: "30mg", price: 79 },
      { dose: "60mg", price: 139 },
    ],
    inStock: true,
    coaAvailable: true,
    image: "https://picsum.photos/seed/semax-vial/600/400",
  },
  {
    id: "selank",
    name: "Selank",
    shortName: "Selank",
    category: "Cognitive",
    tagline: "Anxiolytic nootropic - calm focus & immune modulation",
    mechanism: "Tuftsin Analog Heptapeptide",
    researchSummary:
      "Selank is a synthetic analog of the endogenous immunomodulatory peptide Tuftsin, researched for its anxiolytic and nootropic properties. Studies document GABAergic and serotonergic modulation alongside BDNF upregulation without sedative side effects in trial subjects. For research use only.",
    variants: [
      { dose: "10mg", price: 69 },
      { dose: "30mg", price: 119 },
    ],
    inStock: true,
    coaAvailable: true,
    image: "https://picsum.photos/seed/selank-vial/600/400",
  },

  // ─── Sexual Health ───────────────────────────────────────────────
  {
    id: "pt-141",
    name: "PT-141 (Bremelanotide)",
    shortName: "PT-141",
    category: "Sexual Health",
    tagline: "Melanocortin agonist - studied for sexual function",
    mechanism: "Melanocortin 3/4 Receptor Agonist",
    researchSummary:
      "PT-141 (Bremelanotide) is a cyclic heptapeptide acting as a melanocortin receptor agonist, researched for its centrally mediated effects on sexual arousal and function in both male and female subjects. It operates independently of the vascular pathway studied in prior compounds. For research use only.",
    variants: [
      { dose: "10mg", price: 89 },
      { dose: "20mg", price: 149 },
    ],
    inStock: true,
    coaAvailable: true,
    image: "https://picsum.photos/seed/pt141-vial/600/400",
  },
  {
    id: "melanotan-ii",
    name: "Melanotan II",
    shortName: "MT-II",
    category: "Sexual Health",
    tagline: "Melanocortin agonist - skin pigmentation research",
    mechanism: "Non-selective Melanocortin Receptor Agonist",
    researchSummary:
      "Melanotan II is a cyclic lactam analogue of alpha-MSH studied for its potent melanotropic activity, including research into increased eumelanin production and libido-related pathways. Its broad melanocortin receptor activity (MC1-5R) makes it a subject of diverse dermatological and pharmacological investigation. For research use only.",
    variants: [
      { dose: "10mg", price: 79 },
      { dose: "20mg", price: 139 },
    ],
    inStock: true,
    coaAvailable: true,
    image: "https://picsum.photos/seed/melanotan2-vial/600/400",
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category: Category): Product[] {
  return products.filter((p) => p.category === category);
}

export function getPopularProducts(): Product[] {
  return products.filter((p) => p.popular);
}
