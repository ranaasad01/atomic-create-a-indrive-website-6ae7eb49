"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/Reveal";
import { BRAND, testimonials, type TestimonialType } from "@/lib/data";
import { fadeInUp, staggerContainer, scaleIn, slideInLeft, slideInRight } from "@/lib/motion";
import { ArrowRight, Star, Shield, Clock, DollarSign, MapPin, Users, CheckCircle, Smartphone, ChevronRight } from 'lucide-react';

// ─── Inline data ────────────────────────────────────────────────────────────

const stats = [
  { valueKey: "stats.rides_value", labelKey: "stats.rides_label" },
  { valueKey: "stats.cities_value", labelKey: "stats.cities_label" },
  { valueKey: "stats.countries_value", labelKey: "stats.countries_label" },
  { valueKey: "stats.drivers_value", labelKey: "stats.drivers_label" },
];

const howItWorks = [
  {
    step: "01",
    titleKey: "how.step1_title",
    descKey: "how.step1_desc",
    icon: MapPin,
  },
  {
    step: "02",
    titleKey: "how.step2_title",
    descKey: "how.step2_desc",
    icon: DollarSign,
  },
  {
    step: "03",
    titleKey: "how.step3_title",
    descKey: "how.step3_desc",
    icon: Users,
  },
  {
    step: "04",
    titleKey: "how.step4_title",
    descKey: "how.step4_desc",
    icon: CheckCircle,
  },
];

const features = [
  {
    titleKey: "features.negotiate_title",
    descKey: "features.negotiate_desc",
    icon: DollarSign,
    accent: true,
  },
  {
    titleKey: "features.safety_title",
    descKey: "features.safety_desc",
    icon: Shield,
    accent: false,
  },
  {
    titleKey: "features.instant_title",
    descKey: "features.instant_desc",
    icon: Clock,
    accent: false,
  },
  {
    titleKey: "features.drivers_title",
    descKey: "features.drivers_desc",
    icon: Users,
    accent: false,
  },
  {
    titleKey: "features.tracking_title",
    descKey: "features.tracking_desc",
    icon: MapPin,
    accent: false,
  },
  {
    titleKey: "features.support_title",
    descKey: "features.support_desc",
    icon: Smartphone,
    accent: false,
  },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? "fill-[#00C853] text-[#00C853]" : "text-white/20"}
        />
      ))}
    </div>
  );
}

function TestimonialCard({ item }: { item: TestimonialType }) {
  const t = useTranslations();
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="flex flex-col gap-4 p-6 rounded-2xl bg-white/5 border border-white/10
                 shadow-[0_1px_2px_rgba(0,0,0,0.2),0_8px_24px_-8px_rgba(0,0,0,0.4)]
                 hover:border-[#00C853]/30 hover:bg-white/[0.07] transition-colors duration-300"
    >
      <StarRating rating={item.rating} />
      <p className="text-white/80 text-sm leading-relaxed flex-1">&ldquo;{item.quote}&rdquo;</p>
      <div className="flex items-center gap-3 pt-2 border-t border-white/10">
        <img
          src={item.avatar}
          alt={item.name}
          className="w-10 h-10 rounded-full object-cover ring-2 ring-[#00C853]/30"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              `https://ui-avatars.com/api/?name=${encodeURIComponent(item.name)}&background=00C853&color=000`;
          }}
        />
        <div>
          <p className="text-white font-semibold text-sm">{item.name}</p>
          <p className="text-white/40 text-xs">
            {item.role} &middot; {item.city}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const t = useTranslations();

  return (
    <main className="bg-[#0D0D1A] text-white overflow-x-hidden">
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-[#00C853]/10 blur-[120px]" />
          <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-[#00C853]/5 blur-[80px]" />
          {/* Subtle grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left copy */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="flex flex-col gap-6"
            >
              {/* Badge */}
              <motion.div variants={fadeInUp}>
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00C853]/10 border border-[#00C853]/25 text-[#00C853] text-xs font-semibold tracking-wide">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00C853] animate-pulse" />
                  {t("hero.badge")}
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                variants={fadeInUp}
                className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] text-balance"
              >
                {t("hero.headline_1")}{" "}
                <span className="text-[#00C853] relative">
                  {t("hero.headline_accent")}
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.8, duration: 0.5, ease: "easeOut" }}
                    className="absolute -bottom-1 left-0 right-0 h-[3px] bg-[#00C853]/50 rounded-full origin-left"
                  />
                </span>
                <br />
                {t("hero.headline_2")}
              </motion.h1>

              {/* Subtext */}
              <motion.p
                variants={fadeInUp}
                className="text-white/60 text-lg leading-relaxed max-w-lg text-pretty"
              >
                {t("hero.subtext")}
              </motion.p>

              {/* CTAs */}
              <motion.div variants={fadeInUp} className="flex flex-wrap gap-3 pt-2">
                <motion.a
                  href={BRAND.googlePlayUrl}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00C853] text-black font-bold text-sm
                             shadow-[0_0_24px_rgba(0,200,83,0.4)] hover:shadow-[0_0_36px_rgba(0,200,83,0.6)]
                             transition-all duration-300"
                >
                  {t("hero.cta_primary")} <ArrowRight size={16} />
                </motion.a>
                <motion.a
                  href={BRAND.appStoreUrl}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 border border-white/15
                             text-white font-semibold text-sm hover:bg-white/10 hover:border-white/25
                             transition-all duration-300"
                >
                  {t("hero.cta_secondary")}
                </motion.a>
              </motion.div>

              {/* Trust row */}
              <motion.div
                variants={fadeInUp}
                className="flex items-center gap-4 pt-2"
              >
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00C853]/40 to-[#00C853]/10 border-2 border-[#0D0D1A] flex items-center justify-center text-[10px] font-bold text-[#00C853]"
                    >
                      {i}M
                    </div>
                  ))}
                </div>
                <p className="text-white/50 text-sm">
                  <span className="text-white font-semibold">{t("hero.trust_count")}</span>{" "}
                  {t("hero.trust_label")}
                </p>
              </motion.div>
            </motion.div>

            {/* Right — phone mockup */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              animate="visible"
              className="relative flex justify-center lg:justify-end"
            >
              <div className="relative w-72 sm:w-80">
                {/* Glow behind phone */}
                <div className="absolute inset-0 bg-[#00C853]/20 blur-[60px] rounded-full scale-110" />

                {/* Phone shell */}
                <div className="relative bg-[#1A1A2E] rounded-[2.5rem] border border-white/15 shadow-[0_32px_80px_rgba(0,0,0,0.6)] overflow-hidden">
                  {/* Status bar */}
                  <div className="flex items-center justify-between px-6 pt-4 pb-2">
                    <span className="text-white/50 text-xs">9:41</span>
                    <div className="w-20 h-5 bg-black rounded-full" />
                    <div className="flex gap-1">
                      <div className="w-3 h-3 rounded-full bg-white/20" />
                      <div className="w-3 h-3 rounded-full bg-white/20" />
                    </div>
                  </div>

                  {/* App UI */}
                  <div className="px-5 pb-8 pt-2 flex flex-col gap-4">
                    <div className="text-center">
                      <p className="text-white/40 text-xs">{t("mockup.greeting")}</p>
                      <p className="text-white font-bold text-lg">{t("mockup.where_to")}</p>
                    </div>

                    {/* Search bar */}
                    <div className="flex items-center gap-2 bg-white/10 rounded-xl px-4 py-3">
                      <MapPin size={14} className="text-[#00C853]" />
                      <span className="text-white/60 text-sm">{t("mockup.search_placeholder")}</span>
                    </div>

                    {/* Fare negotiation card */}
                    <div className="bg-[#00C853]/10 border border-[#00C853]/25 rounded-xl p-4">
                      <p className="text-[#00C853] text-xs font-semibold mb-2">{t("mockup.your_offer")}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-white font-black text-2xl">$8.50</span>
                        <div className="flex gap-1">
                          <button className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-white font-bold text-lg">-</button>
                          <button className="w-8 h-8 rounded-lg bg-[#00C853] flex items-center justify-center text-black font-bold text-lg">+</button>
                        </div>
                      </div>
                      <p className="text-white/40 text-xs mt-1">{t("mockup.suggested")}</p>
                    </div>

                    {/* Driver offers */}
                    <div className="flex flex-col gap-2">
                      {[
                        { name: "Alex K.", price: "$9.00", eta: "3 min", rating: "4.9" },
                        { name: "Maria L.", price: "$8.50", eta: "5 min", rating: "4.8" },
                      ].map((driver) => (
                        <div
                          key={driver.name}
                          className="flex items-center justify-between bg-white/5 rounded-xl px-3 py-2.5"
                        >
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-[#00C853]/20 flex items-center justify-center text-[#00C853] text-xs font-bold">
                              {driver.name.charAt(0)}
                            </div>
                            <div>
                              <p className="text-white text-xs font-semibold">{driver.name}</p>
                              <p className="text-white/40 text-[10px]">{driver.eta} &middot; {driver.rating} ★</p>
                            </div>
                          </div>
                          <span className="text-[#00C853] font-bold text-sm">{driver.price}</span>
                        </div>
                      ))}
                    </div>

                    {/* Book button */}
                    <button className="w-full py-3 rounded-xl bg-[#00C853] text-black font-black text-sm shadow-[0_0_16px_rgba(0,200,83,0.4)]">
                      {t("mockup.book_btn")}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────────────────────────── */}
      <Reveal>
        <section className="py-16 border-y border-white/10 bg-white/[0.02]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-8"
            >
              {stats.map((stat) => (
                <motion.div
                  key={stat.valueKey}
                  variants={scaleIn}
                  className="flex flex-col items-center text-center gap-1"
                >
                  <span className="text-4xl sm:text-5xl font-black text-[#00C853]">
                    {t(stat.valueKey)}
                  </span>
                  <span className="text-white/50 text-sm">{t(stat.labelKey)}</span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────────── */}
      <section id="how-it-works" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <span className="inline-block px-3 py-1 rounded-full bg-[#00C853]/10 border border-[#00C853]/20 text-[#00C853] text-xs font-semibold mb-4">
                {t("how.eyebrow")}
              </span>
              <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-balance">
                {t("how.title")}
              </h2>
              <p className="text-white/50 mt-4 max-w-xl mx-auto text-pretty">
                {t("how.subtitle")}
              </p>
            </div>
          </Reveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.step} delay={i * 0.1}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25 }}
                    className="relative flex flex-col gap-4 p-6 rounded-2xl bg-white/[0.04] border border-white/10
                               hover:border-[#00C853]/30 hover:bg-white/[0.07] transition-colors duration-300
                               shadow-[0_1px_2px_rgba(0,0,0,0.1),0_8px_24px_-8px_rgba(0,0,0,0.3)]"
                  >
                    <span className="absolute top-4 right-4 text-5xl font-black text-white/5 select-none">
                      {item.step}
                    </span>
                    <div className="w-11 h-11 rounded-xl bg-[#00C853]/15 border border-[#00C853]/25 flex items-center justify-center">
                      <Icon size={20} className="text-[#00C853]" />
                    </div>
                    <h3 className="font-bold text-white text-lg">{t(item.titleKey)}</h3>
                    <p className="text-white/50 text-sm leading-relaxed">{t(item.descKey)}</p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────────────────── */}
      <section id="features" className="py-24 md:py-32 bg-white/[0.02] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left copy */}
            <Reveal>
              <div className="flex flex-col gap-6">
                <span className="inline-block w-fit px-3 py-1 rounded-full bg-[#00C853]/10 border border-[#00C853]/20 text-[#00C853] text-xs font-semibold">
                  {t("features.eyebrow")}
                </span>
                <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-balance">
                  {t("features.title")}
                </h2>
                <p className="text-white/50 leading-relaxed text-pretty">
                  {t("features.subtitle")}
                </p>
                <Link
                  href="/for-drivers"
                  className="inline-flex items-center gap-2 text-[#00C853] font-semibold text-sm hover:gap-3 transition-all duration-200"
                >
                  {t("features.cta")} <ChevronRight size={16} />
                </Link>
              </div>
            </Reveal>

            {/* Right grid — asymmetric bento */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feat, i) => {
                const Icon = feat.icon;
                return (
                  <Reveal key={feat.titleKey} delay={i * 0.07}>
                    <motion.div
                      whileHover={{ scale: 1.03 }}
                      transition={{ duration: 0.2 }}
                      className={`flex flex-col gap-3 p-5 rounded-2xl border transition-colors duration-300
                        ${feat.accent
                          ? "bg-[#00C853]/10 border-[#00C853]/30 col-span-2"
                          : "bg-white/[0.04] border-white/10 hover:border-[#00C853]/20 hover:bg-white/[0.07]"
                        }
                        shadow-[0_1px_2px_rgba(0,0,0,0.1),0_8px_24px_-8px_rgba(0,0,0,0.3)]`}
                    >
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${feat.accent ? "bg-[#00C853]/20" : "bg-white/5"}`}>
                        <Icon size={18} className={feat.accent ? "text-[#00C853]" : "text-white/60"} />
                      </div>
                      <h3 className={`font-bold text-sm ${feat.accent ? "text-[#00C853]" : "text-white"}`}>
                        {t(feat.titleKey)}
                      </h3>
                      <p className="text-white/50 text-xs leading-relaxed">{t(feat.descKey)}</p>
                    </motion.div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section id="testimonials" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <span className="inline-block px-3 py-1 rounded-full bg-[#00C853]/10 border border-[#00C853]/20 text-[#00C853] text-xs font-semibold mb-4">
                {t("testimonials.eyebrow")}
              </span>
              <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-balance">
                {t("testimonials.title")}
              </h2>
              <p className="text-white/50 mt-4 max-w-xl mx-auto text-pretty">
                {t("testimonials.subtitle")}
              </p>
            </div>
          </Reveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {testimonials.map((item, i) => (
              <Reveal key={item.id} delay={i * 0.08}>
                <TestimonialCard item={item} />
              </Reveal>
            ))}
          </div>

          {/* App store rating strip */}
          <Reveal className="mt-12">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 p-6 rounded-2xl bg-white/[0.03] border border-white/10">
              <div className="flex items-center gap-3">
                <div className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={18} className="fill-[#00C853] text-[#00C853]" />
                  ))}
                </div>
                <span className="text-white font-black text-2xl">4.9</span>
              </div>
              <div className="w-px h-8 bg-white/10 hidden sm:block" />
              <p className="text-white/50 text-sm text-center sm:text-left">
                {t("testimonials.rating_label")}
              </p>
              <div className="w-px h-8 bg-white/10 hidden sm:block" />
              <div className="flex gap-3">
                <motion.a
                  href={BRAND.appStoreUrl}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-semibold hover:bg-white/10 transition-all"
                >
                  {t("testimonials.app_store")}
                </motion.a>
                <motion.a
                  href={BRAND.googlePlayUrl}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-semibold hover:bg-white/10 transition-all"
                >
                  {t("testimonials.google_play")}
                </motion.a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── DRIVER CTA SPLIT ─────────────────────────────────────────────── */}
      <Reveal>
        <section className="py-24 md:py-32 bg-white/[0.02] border-y border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Image side */}
              <motion.div
                variants={slideInLeft}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                className="relative"
              >
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-[0_32px_80px_rgba(0,0,0,0.5)]">
                  <img
                    src="https://picsum.photos/seed/8bbc2ea8ab01/800/600"
                    alt={t("driver_cta.img_alt")}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).style.display = "none";
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D1A]/80 via-transparent to-transparent" />
                  {/* Floating stat */}
                  <div className="absolute bottom-4 left-4 right-4 flex gap-3">
                    <div className="flex-1 bg-black/60 backdrop-blur-md rounded-xl p-3 border border-white/10">
                      <p className="text-[#00C853] font-black text-xl">+40%</p>
                      <p className="text-white/60 text-xs">{t("driver_cta.stat1")}</p>
                    </div>
                    <div className="flex-1 bg-black/60 backdrop-blur-md rounded-xl p-3 border border-white/10">
                      <p className="text-[#00C853] font-black text-xl">0%</p>
                      <p className="text-white/60 text-xs">{t("driver_cta.stat2")}</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Copy side */}
              <motion.div
                variants={slideInRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                className="flex flex-col gap-6"
              >
                <span className="inline-block w-fit px-3 py-1 rounded-full bg-[#00C853]/10 border border-[#00C853]/20 text-[#00C853] text-xs font-semibold">
                  {t("driver_cta.eyebrow")}
                </span>
                <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-balance">
                  {t("driver_cta.title")}
                </h2>
                <p className="text-white/50 leading-relaxed text-pretty">
                  {t("driver_cta.subtitle")}
                </p>
                <ul className="flex flex-col gap-3">
                  {[
                    "driver_cta.benefit1",
                    "driver_cta.benefit2",
                    "driver_cta.benefit3",
                    "driver_cta.benefit4",
                  ].map((key) => (
                    <li key={key} className="flex items-start gap-3">
                      <CheckCircle size={18} className="text-[#00C853] mt-0.5 shrink-0" />
                      <span className="text-white/70 text-sm">{t(key)}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    href="/for-drivers"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#00C853] text-black font-bold text-sm
                               shadow-[0_0_24px_rgba(0,200,83,0.35)] hover:shadow-[0_0_36px_rgba(0,200,83,0.55)]
                               transition-all duration-300"
                  >
                    {t("driver_cta.cta_primary")} <ArrowRight size={16} />
                  </Link>
                  <Link
                    href="/safety"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 border border-white/15
                               text-white font-semibold text-sm hover:bg-white/10 transition-all duration-300"
                  >
                    {t("driver_cta.cta_secondary")}
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
      <Reveal>
        <section className="py-24 md:py-32">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="relative p-10 sm:p-16 rounded-3xl bg-gradient-to-br from-[#00C853]/15 via-[#00C853]/5 to-transparent border border-[#00C853]/25 shadow-[0_0_80px_rgba(0,200,83,0.1)]">
              {/* Glow */}
              <div className="absolute inset-0 rounded-3xl bg-[#00C853]/5 blur-xl pointer-events-none" />

              <div className="relative flex flex-col items-center gap-6">
                <span className="inline-block px-3 py-1 rounded-full bg-[#00C853]/15 border border-[#00C853]/25 text-[#00C853] text-xs font-semibold">
                  {t("final_cta.eyebrow")}
                </span>
                <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-balance">
                  {t("final_cta.title")}
                </h2>
                <p className="text-white/50 max-w-lg text-pretty leading-relaxed">
                  {t("final_cta.subtitle")}
                </p>
                <div className="flex flex-wrap justify-center gap-3 pt-2">
                  <motion.a
                    href={BRAND.googlePlayUrl}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#00C853] text-black font-black text-base
                               shadow-[0_0_32px_rgba(0,200,83,0.45)] hover:shadow-[0_0_48px_rgba(0,200,83,0.65)]
                               transition-all duration-300"
                  >
                    {t("final_cta.cta_primary")} <ArrowRight size={18} />
                  </motion.a>
                  <motion.a
                    href={BRAND.appStoreUrl}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white/5 border border-white/20
                               text-white font-bold text-base hover:bg-white/10 transition-all duration-300"
                  >
                    {t("final_cta.cta_secondary")}
                  </motion.a>
                </div>
                <p className="text-white/30 text-xs">{t("final_cta.disclaimer")}</p>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}