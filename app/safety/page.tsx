"use client";

import { motion, type Variants } from "framer-motion";
import { Shield, MapPin, UserCheck, AlertCircle, Phone, Eye, Lock, CheckCircle, Star, Users, Globe, TrendingUp, ArrowRight, ChevronRight } from 'lucide-react';
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/Reveal";
import { fadeInUp, staggerContainer, scaleIn, slideInLeft, slideInRight } from "@/lib/motion";

const stats = [
  { key: "rides", value: "850M+", labelKey: "safety.stats.rides_label", icon: TrendingUp },
  { key: "drivers", value: "500K+", labelKey: "safety.stats.drivers_label", icon: UserCheck },
  { key: "cities", value: "600+", labelKey: "safety.stats.cities_label", icon: Globe },
  { key: "rating", value: "4.9", labelKey: "safety.stats.rating_label", icon: Star },
];

const featureCards = [
  {
    key: "trip_sharing",
    icon: MapPin,
    color: "#00C853",
    titleKey: "safety.cards.trip_sharing_title",
    descKey: "safety.cards.trip_sharing_desc",
  },
  {
    key: "background_checks",
    icon: UserCheck,
    color: "#00B0FF",
    titleKey: "safety.cards.background_checks_title",
    descKey: "safety.cards.background_checks_desc",
  },
  {
    key: "sos_button",
    icon: AlertCircle,
    color: "#FF5252",
    titleKey: "safety.cards.sos_title",
    descKey: "safety.cards.sos_desc",
  },
];

const splitSections = [
  {
    key: "live_tracking",
    icon: Eye,
    accentColor: "#00C853",
    titleKey: "safety.split.live_tracking_title",
    bodyKey: "safety.split.live_tracking_body",
    bulletKeys: [
      "safety.split.live_tracking_b1",
      "safety.split.live_tracking_b2",
      "safety.split.live_tracking_b3",
    ],
    imageSlug: "/images/safety-live-tracking-map.jpg",
    imageAlt: "Live trip tracking map",
    reverse: false,
  },
  {
    key: "driver_vetting",
    icon: UserCheck,
    accentColor: "#00B0FF",
    titleKey: "safety.split.driver_vetting_title",
    bodyKey: "safety.split.driver_vetting_body",
    bulletKeys: [
      "safety.split.driver_vetting_b1",
      "safety.split.driver_vetting_b2",
      "safety.split.driver_vetting_b3",
    ],
    imageSlug: "/images/safety-driver-verification.jpg",
    imageAlt: "Driver verification process",
    reverse: true,
  },
  {
    key: "emergency_sos",
    icon: Phone,
    accentColor: "#FF5252",
    titleKey: "safety.split.sos_title",
    bodyKey: "safety.split.sos_body",
    bulletKeys: [
      "safety.split.sos_b1",
      "safety.split.sos_b2",
      "safety.split.sos_b3",
    ],
    imageSlug: "/images/safety-sos-emergency-button.jpg",
    imageAlt: "SOS emergency button on phone",
    reverse: false,
  },
  {
    key: "data_privacy",
    icon: Lock,
    accentColor: "#FFD600",
    titleKey: "safety.split.privacy_title",
    bodyKey: "safety.split.privacy_body",
    bulletKeys: [
      "safety.split.privacy_b1",
      "safety.split.privacy_b2",
      "safety.split.privacy_b3",
    ],
    imageSlug: "/images/safety-data-privacy-shield.jpg",
    imageAlt: "Data privacy and encryption",
    reverse: true,
  },
];

const shieldPulse: Variants = {
  hidden: { opacity: 0, scale: 0.7 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const glowRing: Variants = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: {
    opacity: [0, 0.4, 0],
    scale: [0.6, 1.4, 1.8],
    transition: { duration: 2.2, ease: "easeOut", repeat: Infinity, repeatDelay: 1.5 },
  },
};

export default function SafetyPage() {
  const t = useTranslations();

  return (
    <main className="bg-[#0D0D1A] text-white overflow-x-hidden">
      {/* ── Hero ── */}
      <section className="relative min-h-[88vh] flex items-center justify-center overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[#00C853]/8 blur-[120px]" />
          <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-[#00B0FF]/6 blur-[80px]" />
        </div>

        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-28 pb-20">
          {/* Animated shield */}
          <div className="relative inline-flex items-center justify-center mb-10">
            {/* Pulsing rings */}
            <motion.span
              variants={glowRing}
              initial="hidden"
              animate="visible"
              className="absolute w-32 h-32 rounded-full border border-[#00C853]/30"
            />
            <motion.span
              variants={glowRing}
              initial="hidden"
              animate="visible"
              style={{ animationDelay: "0.6s" }}
              className="absolute w-32 h-32 rounded-full border border-[#00C853]/20"
            />
            <motion.div
              variants={shieldPulse}
              initial="hidden"
              animate="visible"
              className="relative w-24 h-24 rounded-2xl bg-gradient-to-br from-[#00C853]/20 to-[#00C853]/5 border border-[#00C853]/30 flex items-center justify-center shadow-[0_0_48px_rgba(0,200,83,0.25)]"
            >
              <Shield size={44} className="text-[#00C853]" />
            </motion.div>
          </div>

          {/* Badge */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00C853]/10 border border-[#00C853]/20 text-[#00C853] text-sm font-semibold mb-6"
          >
            <CheckCircle size={14} />
            {t("safety.hero.badge")}
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-7xl font-black tracking-tight leading-[1.05] text-balance mb-6"
          >
            {t("safety.hero.headline_1")}{" "}
            <span className="text-[#00C853]">{t("safety.hero.headline_accent")}</span>
            {", "}
            {t("safety.hero.headline_2")}
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="text-lg sm:text-xl text-white/60 leading-relaxed max-w-2xl mx-auto mb-10 text-pretty"
          >
            {t("safety.hero.subtext")}
          </motion.p>

          <motion.div
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.a
              href="#"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#00C853] text-black font-bold text-base shadow-[0_0_24px_rgba(0,200,83,0.4)] hover:shadow-[0_0_36px_rgba(0,200,83,0.6)] transition-all duration-300"
            >
              {t("safety.hero.cta_primary")}
              <ArrowRight size={18} />
            </motion.a>
            <motion.a
              href="#features"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-base hover:bg-white/10 transition-all duration-300"
            >
              {t("safety.hero.cta_secondary")}
              <ChevronRight size={18} />
            </motion.a>
          </motion.div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0D0D1A] to-transparent pointer-events-none" />
      </section>

      {/* ── Stats Bar ── */}
      <Reveal>
        <section className="border-y border-white/8 bg-white/[0.02]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8"
            >
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <motion.div
                    key={stat.key}
                    variants={scaleIn}
                    className="flex flex-col items-center text-center gap-2"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#00C853]/10 border border-[#00C853]/20 flex items-center justify-center mb-1">
                      <Icon size={18} className="text-[#00C853]" />
                    </div>
                    <span className="text-3xl font-black tracking-tight text-white">
                      {stat.value}
                    </span>
                    <span className="text-sm text-white/50 font-medium">
                      {t(stat.labelKey)}
                    </span>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* ── Feature Cards ── */}
      <section id="features" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center mb-16">
              <p className="text-[#00C853] font-semibold text-sm uppercase tracking-widest mb-3">
                {t("safety.features.eyebrow")}
              </p>
              <h2 className="text-4xl md:text-5xl font-black tracking-tight text-balance mb-4">
                {t("safety.features.title")}
              </h2>
              <p className="text-white/55 text-lg max-w-2xl mx-auto leading-relaxed text-pretty">
                {t("safety.features.subtitle")}
              </p>
            </div>
          </Reveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {featureCards.map((card) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.key}
                  variants={fadeInUp}
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="relative group rounded-2xl bg-white/[0.03] border border-white/8 p-8 overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.3)] hover:border-white/15 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_16px_40px_-8px_rgba(0,0,0,0.5)] transition-all duration-300"
                >
                  {/* Glow accent */}
                  <div
                    className="absolute top-0 right-0 w-40 h-40 rounded-full blur-[60px] opacity-10 group-hover:opacity-20 transition-opacity duration-500"
                    style={{ background: card.color }}
                  />
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 border"
                    style={{
                      background: `${card.color}15`,
                      borderColor: `${card.color}30`,
                      boxShadow: `0 0 20px ${card.color}20`,
                    }}
                  >
                    <Icon size={26} style={{ color: card.color }} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {t(card.titleKey)}
                  </h3>
                  <p className="text-white/55 leading-relaxed text-sm">
                    {t(card.descKey)}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── Alternating Split Sections ── */}
      <section className="py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-28 md:space-y-36">
          {splitSections.map((sec) => {
            const Icon = sec.icon;
            const textVariant = sec.reverse ? slideInRight : slideInLeft;
            const imgVariant = sec.reverse ? slideInLeft : slideInRight;

            return (
              <div
                key={sec.key}
                className={`flex flex-col ${sec.reverse ? "md:flex-row-reverse" : "md:flex-row"} items-center gap-12 md:gap-20`}
              >
                {/* Text side */}
                <motion.div
                  variants={textVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-80px" }}
                  className="flex-1 min-w-0"
                >
                  <div
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-5 border"
                    style={{
                      background: `${sec.accentColor}12`,
                      borderColor: `${sec.accentColor}25`,
                      color: sec.accentColor,
                    }}
                  >
                    <Icon size={13} />
                    {t(`safety.split.${sec.key}_badge`)}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-black tracking-tight text-balance mb-4 leading-tight">
                    {t(sec.titleKey)}
                  </h2>
                  <p className="text-white/55 leading-relaxed mb-7 text-pretty">
                    {t(sec.bodyKey)}
                  </p>
                  <ul className="space-y-3">
                    {(sec.bulletKeys ?? []).map((bk) => (
                      <li key={bk} className="flex items-start gap-3">
                        <span
                          className="mt-0.5 w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ background: `${sec.accentColor}20` }}
                        >
                          <CheckCircle size={12} style={{ color: sec.accentColor }} />
                        </span>
                        <span className="text-white/70 text-sm leading-relaxed">
                          {t(bk)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {/* Image side */}
                <motion.div
                  variants={imgVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-80px" }}
                  className="flex-1 min-w-0 w-full"
                >
                  <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_8px_48px_rgba(0,0,0,0.5)]">
                    <img
                      src={sec.imageSlug}
                      alt={sec.imageAlt}
                      className="w-full h-72 md:h-96 object-cover"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display = "none";
                      }}
                    />
                    {/* Overlay gradient */}
                    <div
                      className="absolute inset-0 opacity-20"
                      style={{
                        background: `linear-gradient(135deg, ${sec.accentColor}40 0%, transparent 60%)`,
                      }}
                    />
                    {/* Icon badge overlay */}
                    <div
                      className="absolute bottom-4 left-4 flex items-center gap-2 px-4 py-2.5 rounded-xl backdrop-blur-md border"
                      style={{
                        background: `${sec.accentColor}18`,
                        borderColor: `${sec.accentColor}30`,
                      }}
                    >
                      <Icon size={16} style={{ color: sec.accentColor }} />
                      <span className="text-white text-sm font-semibold">
                        {t(`safety.split.${sec.key}_badge`)}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── Safety Report CTA Banner ── */}
      <Reveal>
        <section className="py-24 md:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-3xl overflow-hidden border border-[#00C853]/20 bg-gradient-to-br from-[#00C853]/10 via-[#0D0D1A] to-[#00B0FF]/8 p-10 md:p-16 shadow-[0_0_80px_rgba(0,200,83,0.1)]">
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#00C853]/8 blur-[100px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#00B0FF]/6 blur-[80px] pointer-events-none" />

              <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
                <div className="flex-1 text-center md:text-left">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#00C853]/10 border border-[#00C853]/20 text-[#00C853] text-xs font-semibold mb-5">
                    <Shield size={12} />
                    {t("safety.cta.badge")}
                  </div>
                  <h2 className="text-3xl md:text-4xl font-black tracking-tight text-balance mb-4">
                    {t("safety.cta.title")}
                  </h2>
                  <p className="text-white/55 leading-relaxed max-w-xl text-pretty">
                    {t("safety.cta.body")}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 flex-shrink-0">
                  <motion.a
                    href="#"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#00C853] text-black font-bold text-sm shadow-[0_0_24px_rgba(0,200,83,0.4)] hover:shadow-[0_0_36px_rgba(0,200,83,0.6)] transition-all duration-300"
                  >
                    {t("safety.cta.primary_btn")}
                    <ArrowRight size={16} />
                  </motion.a>
                  <motion.a
                    href="#"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-sm hover:bg-white/10 transition-all duration-300"
                  >
                    {t("safety.cta.secondary_btn")}
                  </motion.a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── Community Trust Section ── */}
      <Reveal>
        <section className="pb-24 md:pb-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <h2 className="text-3xl md:text-4xl font-black tracking-tight text-balance mb-4">
                {t("safety.trust.title")}
              </h2>
              <p className="text-white/55 text-lg max-w-xl mx-auto leading-relaxed text-pretty">
                {t("safety.trust.subtitle")}
              </p>
            </div>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-60px" }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
            >
              {[
                {
                  key: "rides_completed",
                  icon: TrendingUp,
                  value: "850M+",
                  labelKey: "safety.trust.rides_completed",
                  noteKey: "safety.trust.rides_note",
                  color: "#00C853",
                },
                {
                  key: "verified_drivers",
                  icon: UserCheck,
                  value: "500K+",
                  labelKey: "safety.trust.verified_drivers",
                  noteKey: "safety.trust.drivers_note",
                  color: "#00B0FF",
                },
                {
                  key: "cities_covered",
                  icon: Globe,
                  value: "600+",
                  labelKey: "safety.trust.cities_covered",
                  noteKey: "safety.trust.cities_note",
                  color: "#FFD600",
                },
                {
                  key: "avg_rating",
                  icon: Star,
                  value: "4.9",
                  labelKey: "safety.trust.avg_rating",
                  noteKey: "safety.trust.rating_note",
                  color: "#FF5252",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.key}
                    variants={scaleIn}
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.25 }}
                    className="rounded-2xl bg-white/[0.03] border border-white/8 p-7 text-center shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.3)] hover:border-white/15 transition-all duration-300"
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 border"
                      style={{
                        background: `${item.color}15`,
                        borderColor: `${item.color}25`,
                      }}
                    >
                      <Icon size={22} style={{ color: item.color }} />
                    </div>
                    <div className="text-4xl font-black tracking-tight text-white mb-1">
                      {item.value}
                    </div>
                    <div className="text-white/80 font-semibold text-sm mb-1">
                      {t(item.labelKey)}
                    </div>
                    <div className="text-white/40 text-xs">{t(item.noteKey)}</div>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* ── Bottom CTA strip ── */}
      <Reveal>
        <section className="border-t border-white/8 py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <Users size={36} className="text-[#00C853] mx-auto mb-5" />
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-balance mb-4">
              {t("safety.bottom.title")}
            </h2>
            <p className="text-white/55 leading-relaxed mb-8 text-pretty">
              {t("safety.bottom.body")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a
                href="#"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#00C853] text-black font-bold text-sm shadow-[0_0_24px_rgba(0,200,83,0.35)] hover:shadow-[0_0_36px_rgba(0,200,83,0.55)] transition-all duration-300"
              >
                {t("safety.bottom.cta")}
                <ArrowRight size={16} />
              </motion.a>
              <Link
                href="/for-drivers"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-semibold text-sm hover:bg-white/10 transition-all duration-300"
              >
                {t("safety.bottom.driver_link")}
                <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}