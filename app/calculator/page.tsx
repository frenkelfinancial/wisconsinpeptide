"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Syringe,
  Plus,
  Trash,
  ArrowsLeftRight,
  Question,
  ArrowCounterClockwise,
  BookmarkSimple,
  CheckCircle,
  Info,
  Calculator,
  X,
  Flask,
} from "@phosphor-icons/react";

// ─── Types ────────────────────────────────────────────────────────────────────

type SyringeVolume = 0.3 | 0.5 | 1.0;
type MassUnit = "mcg" | "mg";
type VolumeUnit = "mL" | "IU";
type ConvUnit = "mg" | "mcg" | "mL" | "uL";
type ActiveTab = "calculator" | "converter" | "query" | "reverse" | "saved";

interface PeptideEntry {
  id: string;
  amountMg: number;
  doseAmount: number;
  doseUnit: MassUnit;
}

interface SavedCalc {
  id: string;
  title: string;
  timestamp: number;
  syringeVolume: SyringeVolume;
  peptides: PeptideEntry[];
  bacWaterAmount: number;
  bacWaterUnit: VolumeUnit;
}

// ─── Math ─────────────────────────────────────────────────────────────────────

function calcResult(p: PeptideEntry, bacWaterML: number, syringeVolume: SyringeVolume) {
  if (p.amountMg <= 0 || bacWaterML <= 0 || p.doseAmount <= 0) return null;
  const doseInMcg = p.doseUnit === "mcg" ? p.doseAmount : p.doseAmount * 1000;
  const concMcgPerML = (p.amountMg * 1000) / bacWaterML;
  const volML = doseInMcg / concMcgPerML;
  const units = Math.round(volML * 100 * 10) / 10;
  const doses = Math.floor((p.amountMg * 1000) / doseInMcg);
  const concMgPerML = p.amountMg / bacWaterML;
  const maxUnits = syringeVolume * 100;
  return { units, doses, concMgPerML, volML, maxUnits, doseInMcg };
}

function bacML(amount: number, unit: VolumeUnit) {
  return unit === "mL" ? amount : amount / 100;
}

// ─── Shared UI primitives ─────────────────────────────────────────────────────

function InputField({
  value,
  onChange,
  step = 1,
  className = "",
}: {
  value: number;
  onChange: (v: number) => void;
  step?: number;
  className?: string;
}) {
  return (
    <input
      type="number"
      min={0}
      step={step}
      value={value || ""}
      onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
      className={`bg-[#F6F6F6] border border-[#E0E0E0] rounded-lg px-3 py-2.5 text-[#111111] text-sm font-semibold w-full focus:outline-none focus:border-[#C5050C] focus:ring-1 focus:ring-[#C5050C]/20 transition-all duration-150 ${className}`}
    />
  );
}

function SelectField({
  value,
  onChange,
  options,
  className = "",
}: {
  value: string;
  onChange: (v: string) => void;
  options: { label: string; value: string }[];
  className?: string;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={`bg-[#F6F6F6] border border-[#E0E0E0] rounded-lg px-3 py-2.5 text-[#111111] text-sm font-semibold focus:outline-none focus:border-[#C5050C] transition-all cursor-pointer ${className}`}
    >
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

function UnitBadge({ children }: { children: React.ReactNode }) {
  return (
    <span className="flex items-center px-3 bg-[#F6F6F6] border border-[#E0E0E0] rounded-lg text-xs text-[#666666] font-semibold whitespace-nowrap shrink-0">
      {children}
    </span>
  );
}

function SectionCard({
  icon,
  title,
  subtitle,
  children,
  delay = 0,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
      className="bg-white border border-[#E0E0E0] rounded-2xl overflow-hidden shadow-sm"
    >
      {/* Card header */}
      <div className="flex items-center gap-3 px-6 py-4 border-b border-[#E0E0E0] bg-[#F6F6F6]">
        <div className="w-9 h-9 bg-[#C5050C]/10 border border-[#C5050C]/20 rounded-lg flex items-center justify-center shrink-0">
          <span className="text-[#C5050C]">{icon}</span>
        </div>
        <div>
          <h2
            className="text-[#111111] font-bold text-sm"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            {title}
          </h2>
          <p className="text-[#888888] text-xs">{subtitle}</p>
        </div>
      </div>
      {children}
    </motion.div>
  );
}

// ─── Syringe slider ───────────────────────────────────────────────────────────

function SyringeSlider({
  value,
  max,
  syringeVolume,
}: {
  value: number;
  max: number;
  syringeVolume: SyringeVolume;
}) {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  const overflow = value > max;
  const ticks = [0, 25, 50, 75, 100];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-[#888888] font-medium">
        <span>0</span>
        <span className="font-semibold text-[#111111]">
          {syringeVolume}mL syringe · {max} units max
        </span>
      </div>
      <div className="relative h-5 flex items-center">
        <div className="absolute inset-x-0 h-2 bg-[#F0F0F0] rounded-full border border-[#E0E0E0]" />
        <motion.div
          className={`absolute left-0 h-2 rounded-full ${overflow ? "bg-amber-400" : "bg-[#C5050C]"}`}
          animate={{ width: `${pct}%` }}
          transition={{ type: "spring", stiffness: 180, damping: 28 }}
        />
        {!overflow && pct > 0 && (
          <motion.div
            className="absolute w-4 h-4 bg-white rounded-full shadow border-2 border-[#C5050C] -translate-x-1/2"
            animate={{ left: `${pct}%` }}
            transition={{ type: "spring", stiffness: 180, damping: 28 }}
          />
        )}
        {ticks.map((t) => (
          <div
            key={t}
            className="absolute w-px h-2.5 bg-[#E0E0E0] top-1/2 -translate-y-1/2"
            style={{ left: `${t}%` }}
          />
        ))}
      </div>
      <div className="relative h-4">
        {ticks.map((t) => (
          <span
            key={t}
            className="absolute text-[10px] text-[#AAAAAA] -translate-x-1/2"
            style={{ left: `${t}%` }}
          >
            {Math.round((t / 100) * max)}
          </span>
        ))}
      </div>
    </div>
  );
}

// ─── Save modal ───────────────────────────────────────────────────────────────

function SaveModal({ onSave, onClose }: { onSave: (title: string) => void; onClose: () => void }) {
  const [title, setTitle] = useState("");
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/30 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.94, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.94, opacity: 0 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl p-6 w-full max-w-sm border border-[#E0E0E0] shadow-xl"
      >
        <div className="flex items-center justify-between mb-4">
          <h3
            className="text-[#111111] font-bold text-base"
            style={{ fontFamily: "var(--font-outfit)" }}
          >
            Save Calculation
          </h3>
          <button onClick={onClose} className="text-[#AAAAAA] hover:text-[#111111] transition-colors">
            <X size={20} />
          </button>
        </div>
        <input
          type="text"
          placeholder="Label this calculation (optional)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSave(title)}
          autoFocus
          className="w-full bg-[#F6F6F6] border border-[#E0E0E0] rounded-lg px-3 py-2.5 text-[#111111] text-sm placeholder-[#AAAAAA] focus:outline-none focus:border-[#C5050C] focus:ring-1 focus:ring-[#C5050C]/20 mb-4"
        />
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2.5 rounded-lg border border-[#E0E0E0] text-[#666666] text-sm font-medium hover:border-[#C5050C]/40 hover:text-[#111111] transition-all"
          >
            Cancel
          </button>
          <button
            onClick={() => onSave(title)}
            className="flex-1 px-4 py-2.5 rounded-lg bg-[#C5050C] hover:bg-[#9B0409] text-white text-sm font-semibold transition-colors"
          >
            Save
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Main Calculator ──────────────────────────────────────────────────────────

function MainCalculator({
  onSave,
}: {
  onSave: (data: Omit<SavedCalc, "id" | "title" | "timestamp">, title?: string) => void;
}) {
  const [syringeVolume, setSyringeVolume] = useState<SyringeVolume>(1.0);
  const [peptides, setPeptides] = useState<PeptideEntry[]>([
    { id: "1", amountMg: 5, doseAmount: 250, doseUnit: "mcg" },
  ]);
  const [bacWaterAmount, setBacWaterAmount] = useState(5);
  const [bacWaterUnit, setBacWaterUnit] = useState<VolumeUnit>("mL");
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [justSaved, setJustSaved] = useState(false);

  const waterML = bacML(bacWaterAmount, bacWaterUnit);
  const maxUnits = syringeVolume * 100;
  const results = peptides.map((p) => ({ p, r: calcResult(p, waterML, syringeVolume) }));
  const primaryResult = results[0]?.r;

  function addPeptide() {
    if (peptides.length >= 3) return;
    setPeptides((prev) => [
      ...prev,
      { id: String(Date.now()), amountMg: 5, doseAmount: 250, doseUnit: "mcg" },
    ]);
  }

  function updatePeptide(id: string, patch: Partial<PeptideEntry>) {
    setPeptides((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  }

  function handleSave(title: string) {
    onSave({ syringeVolume, peptides, bacWaterAmount, bacWaterUnit }, title);
    setShowSaveModal(false);
    setJustSaved(true);
    setTimeout(() => setJustSaved(false), 2500);
  }

  return (
    <>
      <SectionCard
        icon={<Syringe size={16} weight="fill" />}
        title="Peptide Calculator"
        subtitle="Calculate draw units and doses per vial"
      >
        <div className="p-6 space-y-6">
          {/* Syringe selector */}
          <div>
            <p className="text-xs font-semibold text-[#666666] uppercase tracking-wider mb-3">
              Syringe Volume
            </p>
            <div className="grid grid-cols-3 gap-2">
              {([0.3, 0.5, 1.0] as SyringeVolume[]).map((vol) => (
                <button
                  key={vol}
                  onClick={() => setSyringeVolume(vol)}
                  className={`py-2.5 rounded-lg text-sm font-semibold border transition-all duration-150 ${
                    syringeVolume === vol
                      ? "bg-[#C5050C] border-[#C5050C] text-white shadow-sm"
                      : "bg-white border-[#E0E0E0] text-[#444444] hover:border-[#C5050C]/50 hover:text-[#C5050C]"
                  }`}
                >
                  {vol}mL
                  <span className="block text-[10px] font-normal opacity-70 mt-0.5">
                    {vol * 100} units
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Peptide vials */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-[#666666] uppercase tracking-wider">
                Peptide Vials
              </p>
              {peptides.length < 3 && (
                <button
                  onClick={addPeptide}
                  className="flex items-center gap-1 text-xs font-semibold text-[#C5050C] hover:text-[#9B0409] transition-colors"
                >
                  <Plus size={12} weight="bold" /> Add Peptide
                </button>
              )}
            </div>

            <AnimatePresence>
              {peptides.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
                  className="overflow-hidden"
                >
                  <div className="bg-[#F6F6F6] rounded-xl p-4 border border-[#E0E0E0] space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-[#888888] flex items-center gap-1.5">
                        <Flask size={11} weight="fill" className="text-[#C5050C]" />
                        Peptide {i + 1}
                      </span>
                      {peptides.length > 1 && (
                        <button
                          onClick={() =>
                            setPeptides((prev) => prev.filter((x) => x.id !== p.id))
                          }
                          className="text-[#BBBBBB] hover:text-red-500 transition-colors"
                        >
                          <Trash size={14} />
                        </button>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-[#888888] mb-1.5">
                          Vial Amount
                        </label>
                        <div className="flex gap-2">
                          <InputField
                            value={p.amountMg}
                            onChange={(v) => updatePeptide(p.id, { amountMg: v })}
                            step={0.5}
                            className="flex-1"
                          />
                          <UnitBadge>mg</UnitBadge>
                        </div>
                      </div>
                      <div>
                        <label className="block text-[11px] text-[#888888] mb-1.5">
                          Dose Per Injection
                        </label>
                        <div className="flex gap-2">
                          <InputField
                            value={p.doseAmount}
                            onChange={(v) => updatePeptide(p.id, { doseAmount: v })}
                            step={p.doseUnit === "mcg" ? 50 : 0.05}
                            className="flex-1"
                          />
                          <SelectField
                            value={p.doseUnit}
                            onChange={(v) => updatePeptide(p.id, { doseUnit: v as MassUnit })}
                            options={[
                              { label: "mcg", value: "mcg" },
                              { label: "mg", value: "mg" },
                            ]}
                            className="w-16"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* BAC Water */}
          <div>
            <p className="text-xs font-semibold text-[#666666] uppercase tracking-wider mb-3">
              Bacteriostatic Water
            </p>
            <div className="flex gap-2">
              <InputField
                value={bacWaterAmount}
                onChange={setBacWaterAmount}
                step={0.5}
                className="flex-1"
              />
              <SelectField
                value={bacWaterUnit}
                onChange={(v) => setBacWaterUnit(v as VolumeUnit)}
                options={[
                  { label: "mL", value: "mL" },
                  { label: "IU", value: "IU" },
                ]}
                className="w-20"
              />
            </div>
            {bacWaterUnit === "IU" && bacWaterAmount > 0 && (
              <p className="text-[11px] text-[#888888] mt-1.5">
                {bacWaterAmount} IU = {(bacWaterAmount / 100).toFixed(2)} mL
              </p>
            )}
          </div>
        </div>

        {/* Results panel */}
        <div className="border-t border-[#E0E0E0] bg-[#111111]">
          {/* Syringe visual */}
          <div className="px-6 pt-5 pb-4 border-b border-white/10">
            {primaryResult ? (
              <SyringeSlider
                value={primaryResult.units}
                max={maxUnits}
                syringeVolume={syringeVolume}
              />
            ) : (
              <p className="text-center text-white/30 text-xs py-2">
                Enter values above to see your draw amount
              </p>
            )}
          </div>

          {/* Result lines */}
          <div className="px-6 py-5 space-y-4">
            {results.map(({ p, r }, i) => {
              if (!r) return null;
              const over = r.units > r.maxUnits;
              return (
                <div key={p.id} className="space-y-2">
                  {peptides.length > 1 && (
                    <p className="text-xs font-semibold text-white/40 uppercase tracking-wider">
                      Peptide {i + 1}
                    </p>
                  )}
                  <div className="flex items-start gap-2">
                    {over ? (
                      <Info size={15} weight="fill" className="text-amber-400 shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle size={15} weight="fill" className="text-[#C5050C] shrink-0 mt-0.5" />
                    )}
                    <p className="text-white text-sm font-semibold leading-snug">
                      Draw{" "}
                      <span className={over ? "text-amber-400" : "text-[#C5050C]"}>
                        {r.units} units
                      </span>{" "}
                      for {p.doseAmount}
                      {p.doseUnit} dose
                    </p>
                  </div>
                  {over && (
                    <p className="text-xs text-amber-400/70 pl-5 leading-snug">
                      Exceeds {syringeVolume}mL syringe capacity — add more BAC water or use a larger syringe.
                    </p>
                  )}
                  <div className="flex items-start gap-2">
                    <CheckCircle size={15} weight="fill" className="text-[#C5050C] shrink-0 mt-0.5" />
                    <p className="text-white/70 text-sm leading-snug">
                      Concentration:{" "}
                      <span className="text-white font-semibold">
                        {r.concMgPerML.toFixed(2)} mg/mL
                      </span>{" "}
                      · {r.doses} doses per vial
                    </p>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle size={15} weight="fill" className="text-[#C5050C] shrink-0 mt-0.5" />
                    <p className="text-white/70 text-sm">
                      Volume per dose:{" "}
                      <span className="text-white font-semibold">
                        {r.volML.toFixed(3)} mL
                      </span>
                    </p>
                  </div>
                </div>
              );
            })}

            {results.every(({ r }) => !r) && (
              <p className="text-white/30 text-sm text-center py-1">
                Fill in values above to see results
              </p>
            )}

            <div className="pt-1">
              <motion.button
                onClick={() => setShowSaveModal(true)}
                whileTap={{ scale: 0.97 }}
                className={`flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-lg border transition-all duration-200 ${
                  justSaved
                    ? "bg-green-600/20 border-green-500/40 text-green-400"
                    : "bg-white/6 border-white/15 text-white/60 hover:text-white hover:border-white/35"
                }`}
              >
                {justSaved ? (
                  <>
                    <CheckCircle size={14} weight="fill" className="text-green-400" />
                    Saved!
                  </>
                ) : (
                  <>
                    <BookmarkSimple size={14} weight="bold" />
                    Save Calculation
                  </>
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </SectionCard>

      <AnimatePresence>
        {showSaveModal && (
          <SaveModal onSave={handleSave} onClose={() => setShowSaveModal(false)} />
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Unit Converter ───────────────────────────────────────────────────────────

function UnitConverter() {
  const [val, setVal] = useState(5);
  const [unit, setUnit] = useState<ConvUnit>("mL");
  const [done, setDone] = useState(false);

  function convert(value: number, u: ConvUnit) {
    let mL = 0, mg = 0;
    if (u === "mL") { mL = value; mg = value * 1000; }
    else if (u === "uL") { mL = value / 1000; mg = value; }
    else if (u === "mg") { mg = value; mL = value / 1000; }
    else { mg = value / 1000; mL = value / 1_000_000; }
    return { mg, mcg: mg * 1000, mL, uL: mL * 1000 };
  }

  const result = done ? convert(val, unit) : null;

  const fmt = (n: number) =>
    n < 0.0001 && n > 0
      ? n.toExponential(3)
      : n >= 1000
      ? n.toLocaleString()
      : parseFloat(n.toFixed(6)).toString();

  return (
    <SectionCard
      icon={<ArrowsLeftRight size={16} weight="bold" />}
      title="Unit Converter"
      subtitle="Convert between mass and volume units"
      delay={0.05}
    >
      <div className="p-6 space-y-5">
        <div>
          <p className="text-xs font-semibold text-[#666666] uppercase tracking-wider mb-3">
            Enter Value
          </p>
          <div className="flex gap-2">
            <InputField value={val} onChange={(v) => { setVal(v); setDone(false); }} step={0.1} className="flex-1" />
            <SelectField
              value={unit}
              onChange={(v) => { setUnit(v as ConvUnit); setDone(false); }}
              options={[
                { label: "mL", value: "mL" },
                { label: "uL", value: "uL" },
                { label: "mg", value: "mg" },
                { label: "mcg", value: "mcg" },
              ]}
              className="w-24"
            />
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setDone(true)}
            className="flex-1 py-2.5 rounded-lg bg-[#C5050C] hover:bg-[#9B0409] text-white text-sm font-semibold transition-colors shadow-sm"
          >
            Convert
          </button>
          <button
            onClick={() => { setDone(false); setVal(0); }}
            className="px-4 py-2.5 rounded-lg bg-white border border-[#E0E0E0] text-[#666666] hover:text-[#111111] hover:border-[#C5050C]/40 text-sm font-semibold transition-all"
          >
            Clear
          </button>
        </div>

        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              className="rounded-xl overflow-hidden border border-[#E0E0E0]"
            >
              {[
                { label: "Milligrams (mg)", value: result.mg, u: "mg" },
                { label: "Micrograms (mcg)", value: result.mcg, u: "mcg" },
                { label: "Millilitres (mL)", value: result.mL, u: "mL" },
                { label: "Microlitres (uL)", value: result.uL, u: "uL" },
              ].map((row, i) => (
                <div
                  key={row.u}
                  className={`flex items-center justify-between px-4 py-3 ${
                    i < 3 ? "border-b border-[#F0F0F0]" : ""
                  } ${row.u === unit ? "bg-[#C5050C]/6" : i % 2 === 0 ? "bg-white" : "bg-[#F6F6F6]"}`}
                >
                  <span className="text-sm text-[#555555]">{row.label}</span>
                  <div className="flex items-center gap-2 tabular-nums">
                    <span className="text-sm font-bold text-[#111111]">{fmt(row.value)}</span>
                    <span className="text-xs text-[#AAAAAA] w-8">{row.u}</span>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <p className="text-[11px] text-[#AAAAAA] leading-relaxed">
          Volume ↔ mass conversions assume aqueous density (1 g/mL), appropriate for BAC water reconstitution estimates.
        </p>
      </div>
    </SectionCard>
  );
}

// ─── Dosage Query ─────────────────────────────────────────────────────────────

function DosageQuery() {
  const [vialMg, setVialMg] = useState(5);
  const [doseMcg, setDoseMcg] = useState(250);

  const rows = [1, 2, 3, 5, 10].map((ml) => {
    const conc = (vialMg * 1000) / ml;
    const vol = doseMcg / conc;
    const ticks = Math.round(vol * 100 * 100) / 100;
    return { ml, ticks, vol };
  });

  return (
    <SectionCard
      icon={<Question size={16} weight="bold" />}
      title="Dosage Query"
      subtitle="See draw amounts across BAC water volumes"
      delay={0.1}
    >
      <div className="p-6 space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-semibold text-[#666666] uppercase tracking-wider mb-2.5">
              I have a vial of
            </p>
            <div className="flex gap-2">
              <InputField value={vialMg} onChange={setVialMg} step={0.5} />
              <UnitBadge>mg</UnitBadge>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-[#666666] uppercase tracking-wider mb-2.5">
              And doses of
            </p>
            <div className="flex gap-2">
              <InputField value={doseMcg} onChange={setDoseMcg} step={50} />
              <UnitBadge>mcg</UnitBadge>
            </div>
          </div>
        </div>

        {vialMg > 0 && doseMcg > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl overflow-hidden border border-[#E0E0E0]"
          >
            <div className="grid grid-cols-3 bg-[#111111] px-4 py-3">
              {["BAC Water (mL)", "Draw (IU / units)", "Draw (mL)"].map((h) => (
                <span key={h} className="text-[11px] font-semibold text-white/50 uppercase tracking-wider">
                  {h}
                </span>
              ))}
            </div>
            {rows.map((row, i) => (
              <motion.div
                key={row.ml}
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04, duration: 0.28 }}
                className={`grid grid-cols-3 px-4 py-3 border-b border-[#F0F0F0] last:border-0 ${
                  i % 2 === 0 ? "bg-white" : "bg-[#F6F6F6]"
                }`}
              >
                <span className="text-sm text-[#111111] font-semibold">{row.ml} mL</span>
                <span className="text-sm text-[#C5050C] font-bold tabular-nums">
                  {row.ticks < 0.01 ? "< 0.01" : parseFloat(row.ticks.toFixed(2)).toString()} IU
                </span>
                <span className="text-sm text-[#555555] tabular-nums">
                  {row.vol < 0.001 ? "< 0.001" : parseFloat(row.vol.toFixed(4)).toString()} mL
                </span>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </SectionCard>
  );
}

// ─── Reverse Calculator ───────────────────────────────────────────────────────

function ReverseCalculator() {
  const [vialMg, setVialMg] = useState(5);
  const [doseMcg, setDoseMcg] = useState(250);
  const [units, setUnits] = useState(10);

  const result =
    vialMg > 0 && doseMcg > 0 && units > 0
      ? (vialMg * 10 * units) / doseMcg
      : null;

  return (
    <SectionCard
      icon={<ArrowCounterClockwise size={16} weight="bold" />}
      title="Reverse Calculator"
      subtitle="Find how much BAC water to reconstitute with"
      delay={0.15}
    >
      <div className="p-6 space-y-5">
        <div className="space-y-4">
          {[
            {
              label: "Peptide Vial",
              value: vialMg,
              set: setVialMg,
              step: 0.5,
              unit: "mg",
            },
            {
              label: "Dosage (per injection)",
              value: doseMcg,
              set: setDoseMcg,
              step: 50,
              unit: "mcg",
            },
            {
              label: "Units to draw per injection",
              value: units,
              set: setUnits,
              step: 1,
              unit: "units",
            },
          ].map(({ label, value, set, step, unit }) => (
            <div key={label}>
              <p className="text-xs font-semibold text-[#666666] uppercase tracking-wider mb-2.5">
                {label}
              </p>
              <div className="flex gap-2">
                <InputField value={value} onChange={set} step={step} className="flex-1" />
                <UnitBadge>{unit}</UnitBadge>
              </div>
            </div>
          ))}
        </div>

        <AnimatePresence>
          {result !== null && (
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              className="bg-[#111111] rounded-xl p-5 border border-[#111111]"
            >
              <p
                className="text-white font-bold text-base leading-snug"
                style={{ fontFamily: "var(--font-outfit)" }}
              >
                Reconstitute your peptide vial using{" "}
                <span className="text-[#C5050C]">{result.toFixed(2)} mL</span> of BAC water.
              </p>
              <p className="text-white/40 text-xs mt-2">
                {result.toFixed(2)} mL = {Math.round(result * 100)} units of BAC water.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SectionCard>
  );
}

// ─── Saved Calculations ───────────────────────────────────────────────────────

function SavedCalculations({
  saved,
  onDelete,
}: {
  saved: SavedCalc[];
  onDelete: (id: string) => void;
}) {
  if (saved.length === 0) {
    return (
      <div className="bg-white border border-[#E0E0E0] rounded-2xl py-16 px-6 text-center shadow-sm">
        <BookmarkSimple size={40} weight="thin" className="text-[#CCCCCC] mx-auto mb-3" />
        <p className="text-[#888888] text-sm">No saved calculations yet.</p>
        <p className="text-[#AAAAAA] text-xs mt-1">
          Use the Save button in the calculator to bookmark results.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {saved.map((calc, i) => {
        const wML = bacML(calc.bacWaterAmount, calc.bacWaterUnit);
        return (
          <motion.div
            key={calc.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05, duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
            className="bg-white border border-[#E0E0E0] rounded-2xl overflow-hidden shadow-sm"
          >
            <div className="flex items-start justify-between gap-4 px-6 py-4 bg-[#F6F6F6] border-b border-[#E0E0E0]">
              <div>
                <h3
                  className="text-[#111111] font-bold text-sm"
                  style={{ fontFamily: "var(--font-outfit)" }}
                >
                  {calc.title || "Untitled Calculation"}
                </h3>
                <p className="text-[#AAAAAA] text-xs mt-0.5">
                  {new Date(calc.timestamp).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                    hour: "numeric",
                    minute: "2-digit",
                  })}
                </p>
              </div>
              <button
                onClick={() => onDelete(calc.id)}
                className="text-[#CCCCCC] hover:text-red-500 transition-colors mt-0.5"
              >
                <Trash size={16} />
              </button>
            </div>
            <div className="p-6 space-y-3">
              <div className="flex flex-wrap gap-2">
                <span className="bg-[#C5050C]/10 text-[#C5050C] border border-[#C5050C]/20 text-xs px-2.5 py-1 rounded-full font-semibold">
                  {calc.syringeVolume}mL syringe
                </span>
                <span className="bg-[#F6F6F6] border border-[#E0E0E0] text-[#666666] text-xs px-2.5 py-1 rounded-full">
                  {calc.bacWaterAmount} {calc.bacWaterUnit} BAC water
                </span>
              </div>
              {calc.peptides.map((p, pi) => {
                const res = calcResult(p, wML, calc.syringeVolume);
                return (
                  <div key={p.id} className="text-sm border-t border-[#F0F0F0] pt-3 first:border-0 first:pt-0">
                    <p className="text-[#888888] text-xs mb-1">
                      Peptide {pi + 1}: {p.amountMg}mg · {p.doseAmount}
                      {p.doseUnit}/dose
                    </p>
                    {res && (
                      <p className="text-[#111111] font-semibold">
                        Draw <span className="text-[#C5050C]">{res.units} units</span> · {res.doses} doses per vial
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

const tabs: { id: ActiveTab; label: string }[] = [
  { id: "calculator", label: "Calculator" },
  { id: "converter", label: "Converter" },
  { id: "query", label: "Dosage Query" },
  { id: "reverse", label: "Reverse" },
  { id: "saved", label: "Saved" },
];

export default function CalculatorPage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("calculator");
  const [savedCalcs, setSavedCalcs] = useState<SavedCalc[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const raw = localStorage.getItem("wp_saved_calcs");
      return raw ? (JSON.parse(raw) as SavedCalc[]) : [];
    } catch {
      return [];
    }
  });

  function saveCalc(data: Omit<SavedCalc, "id" | "title" | "timestamp">, title = "") {
    const entry: SavedCalc = { ...data, title, id: String(Date.now()), timestamp: Date.now() };
    setSavedCalcs((prev) => {
      const next = [entry, ...prev];
      try { localStorage.setItem("wp_saved_calcs", JSON.stringify(next)); } catch {}
      return next;
    });
  }

  function deleteCalc(id: string) {
    setSavedCalcs((prev) => {
      const next = prev.filter((c) => c.id !== id);
      try { localStorage.setItem("wp_saved_calcs", JSON.stringify(next)); } catch {}
      return next;
    });
  }

  return (
    <div className="bg-[#F6F6F6] min-h-screen">
      {/* Page header — matches site style */}
      <section className="bg-white border-b border-[#E0E0E0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          >
            <div className="inline-flex items-center gap-2 bg-[#C5050C]/8 border border-[#C5050C]/20 rounded-full px-4 py-1.5 mb-5">
              <Calculator size={12} weight="fill" className="text-[#C5050C]" />
              <span className="text-xs font-semibold text-[#C5050C] uppercase tracking-widest">
                Research Tool
              </span>
            </div>
            <h1
              className="text-4xl lg:text-5xl font-bold text-[#111111] mb-3 leading-tight"
              style={{ fontFamily: "var(--font-outfit)", textWrap: "balance" }}
            >
              Peptide <span className="text-[#C5050C]">Dosage</span> Calculator
            </h1>
            <p className="text-[#666666] text-base leading-relaxed max-w-[56ch]">
              Calculate draw units, reconstitution volumes, and doses per vial. For research
              reference only.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sticky tab bar */}
      <div className="sticky top-16 z-30 bg-white border-b border-[#E0E0E0] shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-0 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex-shrink-0 px-5 py-4 text-sm font-semibold transition-colors duration-150 ${
                  activeTab === tab.id
                    ? "text-[#C5050C]"
                    : "text-[#888888] hover:text-[#111111]"
                }`}
              >
                {tab.label}
                {tab.id === "saved" && savedCalcs.length > 0 && (
                  <span className="ml-1.5 bg-[#C5050C] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                    {savedCalcs.length}
                  </span>
                )}
                {activeTab === tab.id && (
                  <motion.span
                    layoutId="calc-tab-indicator"
                    className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#C5050C] rounded-full"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
          >
            {activeTab === "calculator" && <MainCalculator onSave={saveCalc} />}
            {activeTab === "converter" && <UnitConverter />}
            {activeTab === "query" && <DosageQuery />}
            {activeTab === "reverse" && <ReverseCalculator />}
            {activeTab === "saved" && (
              <SavedCalculations saved={savedCalcs} onDelete={deleteCalc} />
            )}
          </motion.div>
        </AnimatePresence>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 p-4 bg-white border border-[#E0E0E0] rounded-xl"
        >
          <p className="text-[11px] text-[#AAAAAA] leading-relaxed text-center">
            <strong className="text-[#888888]">Research Reference Only.</strong> These calculations
            are a convenience for research planning. Wisconsin Peptides does not warrant their
            accuracy and assumes no liability. Always verify calculations independently before use
            in any research protocol. For research use only — not for human or veterinary
            therapeutic use.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
