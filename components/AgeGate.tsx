"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { WarningCircle, X } from "@phosphor-icons/react";

export default function AgeGate() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const verified = sessionStorage.getItem("age_verified");
    if (!verified) setVisible(true);
  }, []);

  function confirm() {
    sessionStorage.setItem("age_verified", "true");
    setVisible(false);
  }

  function decline() {
    window.location.href = "https://google.com";
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm px-4"
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white w-full max-w-lg rounded-xl shadow-2xl overflow-hidden"
          >
            {/* Red header bar */}
            <div className="bg-[#C5050C] px-8 py-6 text-white">
              <div className="flex items-center gap-3 mb-2">
                <WarningCircle size={28} weight="fill" />
                <span className="text-xs font-semibold uppercase tracking-widest opacity-80">
                  Age Verification Required
                </span>
              </div>
              <h2 className="text-2xl font-bold" style={{ fontFamily: "var(--font-outfit)" }}>
                Wisconsin Peptides
              </h2>
            </div>

            {/* Body */}
            <div className="px-8 py-7">
              <p className="text-[#111111] text-base leading-relaxed mb-4">
                This website is intended strictly for individuals{" "}
                <strong>18 years of age or older</strong> engaged in legitimate scientific research.
              </p>
              <div className="bg-[#F6F6F6] border border-[#E0E0E0] rounded-lg p-4 mb-6 text-sm text-[#555555] leading-relaxed">
                <strong className="text-[#111111]">Research Use Only.</strong> All products offered
                by Wisconsin Peptides are intended solely for in-vitro laboratory and research
                purposes. They are <strong>not approved for human or veterinary use</strong>, are
                not intended for therapeutic application, and must not be used for self-administration
                or any clinical purpose.
              </div>

              <p className="text-sm text-[#666666] mb-6">
                By clicking <strong>"I Verify - Enter Site"</strong> you confirm that you are 18
                years of age or older and understand the research-only nature of these products.
              </p>

              <div className="flex flex-col gap-3">
                <button
                  onClick={confirm}
                  className="w-full bg-[#C5050C] hover:bg-[#9B0409] text-white font-semibold py-3 rounded-lg transition-colors duration-200 text-sm"
                >
                  I Verify I Am 18+ - Enter Site
                </button>
                <button
                  onClick={decline}
                  className="w-full bg-transparent border border-[#E0E0E0] text-[#666666] hover:bg-[#F6F6F6] font-medium py-3 rounded-lg transition-colors duration-200 text-sm"
                >
                  I Am Under 18 - Exit
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
