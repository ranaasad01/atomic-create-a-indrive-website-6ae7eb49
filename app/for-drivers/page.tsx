"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Clock, DollarSign, Shield, Zap, CheckCircle, ChevronDown, ArrowRight, Star, Users, TrendingUp, Car } from 'lucide-react';
import { BRAND } from "@/lib/data";
import { fadeInUp, staggerContainer, scaleIn, slideInLeft, slideInRight } from "@/lib/motion";
import { Reveal } from "@/components/Reveal";
import { useTranslations } from "next-intl";

// ─── Inline mock data ────────────────────────────────────────────────────────

const benefits = [
  {
    id: "b1",
    icon: Clock,
    titleKey: "drivers.benefit_hours_title",
    descKey: "drivers.benefit_hours_desc",
    color: "#00C853",
  },
  {
    id: "b2",
    icon: DollarSign,
    titleKey: "drivers.benefit_fare_title",
    descKey: "drivers.benefit_fare_desc",
    color: "#00C853",
  },
  {
    id: "b3",
    icon: Zap,
    titleKey: "drivers.benefit_payout_title",
    descKey: "drivers.benefit_payout_desc",
    color: "#00C853",
  },
  {
    id: "b4",
    icon: Shield,
    titleKey: "drivers.benefit_insurance_title",
    descKey: "drivers.benefit_insurance_desc",
    color: "#00C853",
  },
];

const steps = [
  {
    id: "s1",
    number: "01",
    titleKey: "drivers.step_apply_title",
    descKey: "drivers.step_apply_desc",
    icon: Users,
  },
  {
    id: "s2",
    number: "02",
    titleKey: "drivers.step_verify_title",
    descKey: "drivers.step_verify_desc",
    icon: CheckCircle,
  },
  {
    id: "s3",
    number: "03",
    titleKey: "drivers.step_drive_title",
    descKey: "drivers.step_drive_desc",
    icon: Car,
  },
  {
    id: "s4",
    number: "04",
    titleKey: "drivers.step_earn_title",
    descKey: "drivers.step_earn_desc",
    icon: TrendingUp,
  },
];

const faqs = [
  { id: "f1", qKey: "drivers.faq1_q", aKey: "drivers.faq1_a" },
  { id: "f2", qKey: "drivers.faq2_q", aKey: "drivers.faq2_a" },
  { id: "f3", qKey: "drivers.faq3_q", aKey: "drivers.faq3_a" },
  { id: "f4", qKey: "drivers.faq4_q", aKey: "drivers.faq4_a" },
  { id: "f5", qKey: "drivers.faq5_q", aKey: "drivers.faq5_a" },
];

const stats = [
  { id: "st1", valueKey: "drivers.stat1_value", labelKey: "drivers.stat1_label" },
  { id: "st2", valueKey: "drivers.stat2_value", labelKey: "drivers.stat2_label" },
  { id: "st3", valueKey: "drivers.stat3_value", labelKey: "drivers.stat3_label" },
];

// ─── Earnings Calculator ─────────────────────────────────────────────────────

function EarningsCalculator() {
  const t = useTranslations();
  const [hoursPerDay, setHoursPerDay] = useState<number>(6);
  const [daysPerWeek, setDaysPerWeek] = useState<number>(5);

  const ratePerHour = 18;
  const weeklyEstimate = hoursPerDay * daysPerWeek * ratePerHour;
  const monthlyEstimate = weeklyEstimate * 4;

  const handleHoursChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setHoursPerDay(Math.min(12, Math.max(1, val)));
  };

  const handleDaysChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setDaysPerWeek(Math.min(7, Math.max(1, val)));
  };

  const fillPct = ((hoursPerDay - 1) / 11) * 100;
  const daysFillPct = ((daysPerWeek - 1) / 6) * 100;

  return (
    <div className="bg-[#0D0D1A] border border-white/10 rounded-2xl p-8 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.4)]">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-xl bg-[#00C853]/10 border border-[#00C853]/20 flex items-center justify-center">
          <TrendingUp size={20} className="text-[#00C853]" />
        </div>
        <div>
          <h3 className="text-white font-bold text-lg">{t("drivers.calc_title")}</h3>
          <p className="text-white/50 text-sm">{t("drivers.calc_sub")}</p>
        </div>
      </div>

      <div className="space-y-7">
        {/* Hours per day */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="text-white/70 text-sm font-medium">{t("drivers.calc_hours_label")}</label>
            <span className="text-[#00C853] font-bold text-lg">{hoursPerDay}h</span>
          </div>
          <div className="relative">
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#00C853] to-[#69F0AE] transition-all duration-200"
                style={{ width: `${fillPct}%` }}
              />
            </div>
            <input
              type="range"
              min={1}
              max={12}
              value={hoursPerDay}
              onChange={handleHoursChange}
              className="absolute inset-0 w-full opacity-0 cursor-pointer h-2"
            />
          </div>
          <div className="flex justify-between text-white/30 text-xs mt-1.5">
            <span>1h</span>
            <span>12h</span>
          </div>
        </div>

        {/* Days per week */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <label className="text-white/70 text-sm font-medium">{t("drivers.calc_days_label")}</label>
            <span className="text-[#00C853] font-bold text-lg">{daysPerWeek}d</span>
          </div>
          <div className="relative">
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#00C853] to-[#69F0AE] transition-all duration-200"
                style={{ width: `${daysFillPct}%` }}
              />
            </div>
            <input
              type="range"
              min={1}
              max={7}
              value={daysPerWeek}
              onChange={handleDaysChange}
              className="absolute inset-0 w-full opacity-0 cursor-pointer h-2"
            />
          </div>
          <div className="flex justify-between text-white/30 text-xs mt-1.5">
            <span>1d</span>
            <span>7d</span>
          </div>
        </div>
      </div>

      {/* Result */}
      <div className="mt-8 p-6 rounded-xl bg-[#00C853]/5 border border-[#00C853]/20">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-white/50 text-xs uppercase tracking-widest mb-1">{t("drivers.calc_weekly")}</p>
            <motion.p
              key={weeklyEstimate}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="text-white font-black text-3xl"
            >
              ${weeklyEstimate.toLocaleString("en-US")}
            </motion.p>
          </div>
          <div>
            <p className="text-white/50 text-xs uppercase tracking-widest mb-1">{t("drivers.calc_monthly")}</p>
            <motion.p
              key={monthlyEstimate}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              className="text-white font-black text-3xl"
            >
              ${monthlyEstimate.toLocaleString("en-US")}
            </motion.p>
          </div>
        </div>
        <p className="text-white/30 text-xs mt-3">{t("drivers.calc_disclaimer")}</p>
      </div>
    </div>
  );
}

// ─── FAQ Accordion ────────────────────────────────────────────────────────────

function FaqAccordion() {
  const t = useTranslations();
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-3">
      {faqs.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <div
            key={faq.id}
            className={`rounded-xl border transition-all duration-300 overflow-hidden ${
              isOpen
                ? "border-[#00C853]/30 bg-[#00C853]/5"
                : "border-white/10 bg-white/[0.02] hover:border-white/20"
            }`}
          >
            <button
              onClick={() => toggle(faq.id)}
              className="w-full flex items-center justify-between px-6 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span className={`font-semibold text-sm md:text-base transition-colors ${isOpen ? "text-[#00C853]" : "text-white"}`}>
                {t(faq.qKey)}
              </span>
              <motion.span
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.25 }}
                className="ml-4 flex-shrink-0"
              >
                <ChevronDown size={18} className={isOpen ? "text-[#00C853]" : "text-white/40"} />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <p className="px-6 pb-5 text-white/60 text-sm leading-relaxed">
                    {t(faq.aKey)}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function ForDriversPage() {
  const t = useTranslations();

  const heroVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  const heroChild: Variants = {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <main className="bg-[#0A0A14] text-white overflow-x-hidden">
      {/* ── Hero ── */}
      <section className="relative min-h-[90vh] flex items-center pt-24 pb-20 overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-[#00C853]/8 blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#00C853]/5 blur-[100px]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left: copy */}
            <motion.div variants={heroVariants} initial="hidden" animate="visible">
              <motion.div variants={heroChild} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00C853]/10 border border-[#00C853]/20 mb-6">
                <Star size={14} className="text-[#00C853]" />
                <span className="text-[#00C853] text-sm font-semibold">{t("drivers.hero_badge")}</span>
              </motion.div>

              <motion.h1
                variants={heroChild}
                className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] text-balance mb-6"
              >
                {t("drivers.hero_headline_1")}{" "}
                <span className="text-[#00C853]">{t("drivers.hero_headline_accent")}</span>
                <br />
                {t("drivers.hero_headline_2")}
              </motion.h1>

              <motion.p
                variants={heroChild}
                className="text-white/60 text-lg leading-relaxed max-w-lg mb-10 text-pretty"
              >
                {t("drivers.hero_sub")}
              </motion.p>

              <motion.div variants={heroChild} className="flex flex-wrap gap-4">
                <motion.a
                  href={BRAND.googlePlayUrl}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#00C853] text-black font-bold text-base shadow-[0_0_24px_rgba(0,200,83,0.4)] hover:shadow-[0_0_36px_rgba(0,200,83,0.6)] transition-all duration-300"
                >
                  {t("drivers.hero_cta_primary")} <ArrowRight size={18} />
                </motion.a>
                <motion.a
                  href="#how-it-works"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-xl border border-white/15 text-white font-semibold text-base hover:bg-white/5 transition-all duration-300"
                >
                  {t("drivers.hero_cta_secondary")}
                </motion.a>
              </motion.div>

              {/* Mini stats */}
              <motion.div variants={heroChild} className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-white/10">
                {stats.map((s) => (
                  <div key={s.id}>
                    <p className="text-[#00C853] font-black text-2xl">{t(s.valueKey)}</p>
                    <p className="text-white/50 text-sm mt-0.5">{t(s.labelKey)}</p>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Right: calculator */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              animate="visible"
              transition={{ delay: 0.3 }}
            >
              <EarningsCalculator />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Benefits Grid ── */}
      <Reveal>
        <section className="py-24 md:py-32 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <p className="text-[#00C853] text-sm font-semibold uppercase tracking-widest mb-3">{t("drivers.benefits_eyebrow")}</p>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-balance">{t("drivers.benefits_title")}</h2>
              <p className="text-white/50 mt-4 max-w-xl mx-auto leading-relaxed">{t("drivers.benefits_sub")}</p>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {benefits.map((b, i) => {
                const Icon = b.icon;
                return (
                  <motion.div
                    key={b.id}
                    variants={scaleIn}
                    whileHover={{ y: -6, transition: { duration: 0.25 } }}
                    className="group relative p-7 rounded-2xl bg-white/[0.03] border border-white/8 hover:border-[#00C853]/30 hover:bg-[#00C853]/5 transition-all duration-300 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.3)]"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#00C853]/10 border border-[#00C853]/20 flex items-center justify-center mb-5 group-hover:shadow-[0_0_20px_rgba(0,200,83,0.3)] transition-all duration-300">
                      <Icon size={22} className="text-[#00C853]" />
                    </div>
                    <h3 className="text-white font-bold text-lg mb-2">{t(b.titleKey)}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{t(b.descKey)}</p>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* ── How It Works / Onboarding Timeline ── */}
      <Reveal>
        <section id="how-it-works" className="py-24 md:py-32 bg-[#080810]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              {/* Left: heading */}
              <div className="lg:sticky lg:top-28">
                <p className="text-[#00C853] text-sm font-semibold uppercase tracking-widest mb-3">{t("drivers.steps_eyebrow")}</p>
                <h2 className="text-4xl md:text-5xl font-black tracking-tight text-balance mb-6">{t("drivers.steps_title")}</h2>
                <p className="text-white/50 leading-relaxed mb-8">{t("drivers.steps_sub")}</p>
                <motion.a
                  href={BRAND.googlePlayUrl}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00C853] text-black font-bold shadow-[0_0_20px_rgba(0,200,83,0.35)] hover:shadow-[0_0_32px_rgba(0,200,83,0.55)] transition-all duration-300"
                >
                  {t("drivers.steps_cta")} <ArrowRight size={16} />
                </motion.a>
              </div>

              {/* Right: steps */}
              <div className="relative">
                {/* Vertical line */}
                <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#00C853]/40 via-[#00C853]/20 to-transparent" />

                <div className="space-y-8">
                  {steps.map((step, i) => {
                    const Icon = step.icon;
                    return (
                      <Reveal key={step.id} delay={i * 0.1}>
                        <div className="relative flex gap-6 pl-16">
                          {/* Step dot */}
                          <div className="absolute left-0 w-12 h-12 rounded-full bg-[#0A0A14] border-2 border-[#00C853] flex items-center justify-center shadow-[0_0_16px_rgba(0,200,83,0.3)]">
                            <Icon size={18} className="text-[#00C853]" />
                          </div>

                          <div className="flex-1 pb-2">
                            <div className="flex items-center gap-3 mb-2">
                              <span className="text-[#00C853]/50 text-xs font-bold tracking-widest">{step.number}</span>
                              <h3 className="text-white font-bold text-lg">{t(step.titleKey)}</h3>
                            </div>
                            <p className="text-white/50 text-sm leading-relaxed">{t(step.descKey)}</p>
                          </div>
                        </div>
                      </Reveal>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── Social Proof Strip ── */}
      <Reveal>
        <section className="py-16 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 rounded-2xl overflow-hidden">
              {[
                { valueKey: "drivers.proof1_value", labelKey: "drivers.proof1_label" },
                { valueKey: "drivers.proof2_value", labelKey: "drivers.proof2_label" },
                { valueKey: "drivers.proof3_value", labelKey: "drivers.proof3_label" },
              ].map((item, i) => (
                <div key={i} className="bg-[#0A0A14] px-10 py-10 text-center">
                  <p className="text-[#00C853] font-black text-4xl md:text-5xl mb-2">{t(item.valueKey)}</p>
                  <p className="text-white/50 text-sm">{t(item.labelKey)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── FAQ ── */}
      <Reveal>
        <section className="py-24 md:py-32">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <p className="text-[#00C853] text-sm font-semibold uppercase tracking-widest mb-3">{t("drivers.faq_eyebrow")}</p>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-balance">{t("drivers.faq_title")}</h2>
              <p className="text-white/50 mt-4 leading-relaxed">{t("drivers.faq_sub")}</p>
            </div>
            <FaqAccordion />
            <div className="mt-12 text-center">
              <p className="text-white/40 text-sm mb-4">{t("drivers.faq_contact_prompt")}</p>
              <a
                href={`mailto:${BRAND.driverEmail}`}
                className="inline-flex items-center gap-2 text-[#00C853] font-semibold text-sm hover:underline"
              >
                {BRAND.driverEmail} <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── Final CTA Banner ── */}
      <Reveal>
        <section className="py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#00C853]/15 via-[#00C853]/5 to-transparent border border-[#00C853]/20 p-12 md:p-16 text-center">
              {/* Glow */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-[#00C853]/10 blur-[80px]" />
              </div>
              <div className="relative">
                <p className="text-[#00C853] text-sm font-semibold uppercase tracking-widest mb-4">{t("drivers.cta_eyebrow")}</p>
                <h2 className="text-4xl md:text-5xl font-black tracking-tight text-balance mb-5">{t("drivers.cta_title")}</h2>
                <p className="text-white/60 max-w-xl mx-auto leading-relaxed mb-10">{t("drivers.cta_sub")}</p>
                <div className="flex flex-wrap justify-center gap-4">
                  <motion.a
                    href={BRAND.googlePlayUrl}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#00C853] text-black font-bold text-base shadow-[0_0_28px_rgba(0,200,83,0.45)] hover:shadow-[0_0_40px_rgba(0,200,83,0.65)] transition-all duration-300"
                  >
                    {t("drivers.cta_button")} <ArrowRight size={18} />
                  </motion.a>
                  <motion.a
                    href={BRAND.appStoreUrl}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-white/15 text-white font-semibold text-base hover:bg-white/5 transition-all duration-300"
                  >
                    {t("drivers.cta_button_ios")}
                  </motion.a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}