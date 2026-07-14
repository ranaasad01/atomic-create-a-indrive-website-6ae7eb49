"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Search, MapPin, CheckCircle, Clock, Send, ChevronDown, Globe } from 'lucide-react';
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/Reveal";
import { staggerContainer, fadeInUp, scaleIn } from "@/lib/motion";
import { cities, type City } from "@/lib/data";

const REGIONS = ["All", "Americas", "Europe", "Asia", "Africa", "Middle East"] as const;
type Region = (typeof REGIONS)[number];

const REGION_MAP: Record<string, Region> = {
  "North America": "Americas",
  "Latin America": "Americas",
  "Eastern Europe": "Europe",
  "Central Asia": "Asia",
  "South Asia": "Asia",
  "Southeast Asia": "Asia",
  "Middle East & Africa": "Middle East",
};

const extendedCities: (City & { comingSoon?: boolean; rides?: string; drivers?: string })[] = [
  ...cities.map((c) => ({ ...c, comingSoon: false })),
  { name: "Buenos Aires", country: "Argentina", region: "Latin America", active: false, comingSoon: true },
  { name: "Santiago", country: "Chile", region: "Latin America", active: false, comingSoon: true },
  { name: "Casablanca", country: "Morocco", region: "Middle East & Africa", active: false, comingSoon: true },
  { name: "Baku", country: "Azerbaijan", region: "Eastern Europe", active: false, comingSoon: true },
  { name: "Bishkek", country: "Kyrgyzstan", region: "Central Asia", active: false, comingSoon: true },
  { name: "Colombo", country: "Sri Lanka", region: "South Asia", active: false, comingSoon: true },
];

const cityStats: Record<string, { rides: string; drivers: string }> = {
  "New York": { rides: "2.4M+", drivers: "18K+" },
  "Los Angeles": { rides: "1.8M+", drivers: "14K+" },
  "Mexico City": { rides: "3.1M+", drivers: "22K+" },
  "São Paulo": { rides: "4.2M+", drivers: "31K+" },
  "Bogotá": { rides: "2.7M+", drivers: "19K+" },
  "Lima": { rides: "1.9M+", drivers: "15K+" },
  "Cairo": { rides: "5.6M+", drivers: "42K+" },
  "Lagos": { rides: "3.8M+", drivers: "28K+" },
  "Nairobi": { rides: "2.1M+", drivers: "16K+" },
  "Almaty": { rides: "1.4M+", drivers: "11K+" },
  "Tashkent": { rides: "1.2M+", drivers: "9K+" },
  "Tbilisi": { rides: "0.9M+", drivers: "7K+" },
  "Yerevan": { rides: "0.7M+", drivers: "5K+" },
  "Dhaka": { rides: "2.9M+", drivers: "21K+" },
  "Karachi": { rides: "3.3M+", drivers: "25K+" },
  "Jakarta": { rides: "4.1M+", drivers: "30K+" },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

function getRegionLabel(region: string): Region {
  return REGION_MAP[region] ?? "Asia";
}

function CityCard({
  city,
  index,
}: {
  city: City & { comingSoon?: boolean };
  index: number;
}) {
  const t = useTranslations();
  const stats = cityStats[city.name];
  const isActive = city.active && !city.comingSoon;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="relative group rounded-2xl border border-white/8 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-sm overflow-hidden shadow-[0_2px_8px_rgba(0,0,0,0.3),0_16px_40px_-12px_rgba(0,0,0,0.5)] hover:border-white/15 hover:shadow-[0_4px_16px_rgba(0,0,0,0.4),0_24px_48px_-12px_rgba(0,200,83,0.08)] transition-all duration-300"
    >
      {/* Subtle glow on active cards */}
      {isActive && (
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#00C853]/8 rounded-full blur-2xl" />
        </div>
      )}

      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-2.5">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                isActive
                  ? "bg-[#00C853]/15 border border-[#00C853]/25"
                  : "bg-white/5 border border-white/10"
              }`}
            >
              <MapPin
                size={16}
                className={isActive ? "text-[#00C853]" : "text-white/30"}
              />
            </div>
            <div>
              <h3 className="text-white font-bold text-base leading-tight">
                {city.name}
              </h3>
              <p className="text-white/45 text-xs mt-0.5">{city.country}</p>
            </div>
          </div>

          {isActive ? (
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#00C853]/15 border border-[#00C853]/25 text-[#00C853] text-xs font-semibold flex-shrink-0">
              <CheckCircle size={10} />
              {t("cities.badge_active")}
            </span>
          ) : (
            <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold flex-shrink-0">
              <Clock size={10} />
              {t("cities.badge_soon")}
            </span>
          )}
        </div>

        {isActive && stats && (
          <div className="mt-4 pt-4 border-t border-white/8 grid grid-cols-2 gap-3">
            <div>
              <p className="text-[#00C853] font-bold text-sm">{stats.rides}</p>
              <p className="text-white/35 text-xs mt-0.5">{t("cities.stat_rides")}</p>
            </div>
            <div>
              <p className="text-[#00C853] font-bold text-sm">{stats.drivers}</p>
              <p className="text-white/35 text-xs mt-0.5">{t("cities.stat_drivers")}</p>
            </div>
          </div>
        )}

        {!isActive && (
          <div className="mt-4 pt-4 border-t border-white/8">
            <p className="text-white/30 text-xs">{t("cities.coming_soon_desc")}</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function CitiesPage() {
  const t = useTranslations();
  const [search, setSearch] = useState("");
  const [activeRegion, setActiveRegion] = useState<Region>("All");
  const [formData, setFormData] = useState({ name: "", city: "", email: "" });
  const [submitted, setSubmitted] = useState(false);

  const filteredCities = useMemo(() => {
    return extendedCities.filter((city) => {
      const matchesSearch =
        search.trim() === "" ||
        city.name.toLowerCase().includes(search.toLowerCase()) ||
        city.country.toLowerCase().includes(search.toLowerCase());

      const cityRegion = getRegionLabel(city.region);
      const matchesRegion =
        activeRegion === "All" || cityRegion === activeRegion;

      return matchesSearch && matchesRegion;
    });
  }, [search, activeRegion]);

  const activeCitiesCount = extendedCities.filter((c) => c.active && !c.comingSoon).length;
  const comingSoonCount = extendedCities.filter((c) => c.comingSoon).length;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.city.trim() || !formData.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-[#0D0D1A] text-white">
      {/* ── Hero ── */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background mesh */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[#00C853]/6 rounded-full blur-[120px]" />
          <div className="absolute top-20 left-1/4 w-64 h-64 bg-[#00C853]/4 rounded-full blur-[80px]" />
          {/* Subtle dot grid */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "radial-gradient(circle, #ffffff 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.div variants={fadeInUp} className="mb-4">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00C853]/10 border border-[#00C853]/20 text-[#00C853] text-sm font-semibold">
                <Globe size={14} />
                {t("cities.hero_badge")}
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-[1.05] text-balance mb-5"
            >
              {t("cities.hero_title_1")}{" "}
              <span className="text-[#00C853]">{t("cities.hero_title_accent")}</span>{" "}
              {t("cities.hero_title_2")}
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-white/55 text-lg leading-relaxed text-pretty mb-10"
            >
              {t("cities.hero_sub")}
            </motion.p>

            {/* Stats row */}
            <motion.div
              variants={fadeInUp}
              className="flex flex-wrap justify-center gap-8 mb-10"
            >
              {[
                { value: `${activeCitiesCount}+`, labelKey: "cities.stat_active_cities" },
                { value: "50+", labelKey: "cities.stat_countries" },
                { value: "150M+", labelKey: "cities.stat_rides_total" },
              ].map((stat) => (
                <div key={stat.labelKey} className="text-center">
                  <p className="text-3xl font-black text-[#00C853]">{stat.value}</p>
                  <p className="text-white/45 text-sm mt-1">{t(stat.labelKey)}</p>
                </div>
              ))}
            </motion.div>

            {/* Search input */}
            <motion.div variants={scaleIn} className="relative max-w-xl mx-auto">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35 pointer-events-none"
              />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("cities.search_placeholder")}
                className="w-full pl-11 pr-4 py-4 rounded-2xl bg-white/6 border border-white/12 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#00C853]/50 focus:ring-2 focus:ring-[#00C853]/20 transition-all duration-300 shadow-[0_4px_24px_rgba(0,0,0,0.3)]"
              />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Region Filter Tabs ── */}
      <Reveal>
        <section className="sticky top-16 md:top-20 z-30 bg-[#0D0D1A]/90 backdrop-blur-xl border-b border-white/8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-1 overflow-x-auto py-3 scrollbar-hide">
              {REGIONS.map((region) => {
                const count =
                  region === "All"
                    ? extendedCities.length
                    : extendedCities.filter(
                        (c) => getRegionLabel(c.region) === region
                      ).length;
                return (
                  <motion.button
                    key={region}
                    onClick={() => setActiveRegion(region)}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className={`relative flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
                      activeRegion === region
                        ? "text-[#00C853] bg-[#00C853]/10 border border-[#00C853]/25"
                        : "text-white/50 hover:text-white hover:bg-white/5 border border-transparent"
                    }`}
                  >
                    {t(`cities.region_${region.toLowerCase().replace(/ /g, "_").replace(/&/g, "and")}`)}
                    <span
                      className={`text-xs px-1.5 py-0.5 rounded-full ${
                        activeRegion === region
                          ? "bg-[#00C853]/20 text-[#00C853]"
                          : "bg-white/8 text-white/35"
                      }`}
                    >
                      {count}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── City Grid ── */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results count */}
          <Reveal>
            <div className="flex items-center justify-between mb-8">
              <p className="text-white/45 text-sm">
                {t("cities.results_count", { count: filteredCities.length })}
              </p>
              <div className="flex items-center gap-4 text-xs text-white/35">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#00C853]" />
                  {t("cities.legend_active")}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  {t("cities.legend_soon")}
                </span>
              </div>
            </div>
          </Reveal>

          <AnimatePresence mode="wait">
            {filteredCities.length > 0 ? (
              <motion.div
                key={`${activeRegion}-${search}`}
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, transition: { duration: 0.2 } }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
              >
                {filteredCities.map((city, i) => (
                  <CityCard key={`${city.name}-${city.country}`} city={city} index={i} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-center py-24"
              >
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4">
                  <Search size={24} className="text-white/25" />
                </div>
                <p className="text-white/50 font-semibold text-lg mb-2">
                  {t("cities.no_results_title")}
                </p>
                <p className="text-white/30 text-sm">
                  {t("cities.no_results_sub")}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* ── Coverage Map Banner ── */}
      <Reveal>
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#00C853]/10 via-[#0D0D1A] to-[#0D0D1A] shadow-[0_8px_40px_rgba(0,0,0,0.5)]">
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-0 left-0 w-80 h-80 bg-[#00C853]/8 rounded-full blur-[100px]" />
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#00C853]/5 rounded-full blur-[80px]" />
              </div>
              <div className="relative px-8 py-14 md:px-16 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="text-center md:text-left">
                  <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white mb-3">
                    {t("cities.coverage_title")}
                  </h2>
                  <p className="text-white/50 text-base leading-relaxed max-w-md">
                    {t("cities.coverage_sub")}
                  </p>
                </div>
                <div className="grid grid-cols-3 gap-6 flex-shrink-0">
                  {[
                    { value: "6", labelKey: "cities.coverage_continents" },
                    { value: "50+", labelKey: "cities.coverage_countries" },
                    { value: "150M+", labelKey: "cities.coverage_rides" },
                  ].map((item) => (
                    <div key={item.labelKey} className="text-center">
                      <p className="text-3xl font-black text-[#00C853]">{item.value}</p>
                      <p className="text-white/40 text-xs mt-1 leading-tight">{t(item.labelKey)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── Request Your City CTA Form ── */}
      <Reveal>
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Left copy */}
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00C853]/10 border border-[#00C853]/20 text-[#00C853] text-xs font-semibold mb-5">
                  <MapPin size={12} />
                  {t("cities.request_badge")}
                </span>
                <h2 className="text-3xl md:text-4xl font-black tracking-tight text-white leading-tight mb-4 text-balance">
                  {t("cities.request_title")}
                </h2>
                <p className="text-white/50 leading-relaxed mb-8 text-pretty">
                  {t("cities.request_sub")}
                </p>
                <ul className="space-y-3">
                  {[
                    "cities.request_point_1",
                    "cities.request_point_2",
                    "cities.request_point_3",
                  ].map((key) => (
                    <li key={key} className="flex items-start gap-3 text-white/60 text-sm">
                      <CheckCircle size={16} className="text-[#00C853] mt-0.5 flex-shrink-0" />
                      {t(key)}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right form */}
              <div className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm p-8 shadow-[0_4px_32px_rgba(0,0,0,0.4)]">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-8"
                    >
                      <div className="w-16 h-16 rounded-full bg-[#00C853]/15 border border-[#00C853]/30 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle size={28} className="text-[#00C853]" />
                      </div>
                      <h3 className="text-white font-bold text-xl mb-2">
                        {t("cities.form_success_title")}
                      </h3>
                      <p className="text-white/50 text-sm leading-relaxed">
                        {t("cities.form_success_sub")}
                      </p>
                      <motion.button
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({ name: "", city: "", email: "" });
                        }}
                        className="mt-6 px-5 py-2.5 rounded-xl border border-white/15 text-white/60 text-sm hover:text-white hover:border-white/30 transition-all"
                      >
                        {t("cities.form_reset")}
                      </motion.button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      <div>
                        <label className="block text-white/70 text-sm font-medium mb-2">
                          {t("cities.form_name_label")}
                        </label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, name: e.target.value }))
                          }
                          placeholder={t("cities.form_name_placeholder")}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm focus:outline-none focus:border-[#00C853]/50 focus:ring-1 focus:ring-[#00C853]/25 transition-all"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm font-medium mb-2">
                          {t("cities.form_city_label")}
                        </label>
                        <input
                          type="text"
                          value={formData.city}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, city: e.target.value }))
                          }
                          placeholder={t("cities.form_city_placeholder")}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm focus:outline-none focus:border-[#00C853]/50 focus:ring-1 focus:ring-[#00C853]/25 transition-all"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm font-medium mb-2">
                          {t("cities.form_email_label")}
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, email: e.target.value }))
                          }
                          placeholder={t("cities.form_email_placeholder")}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 text-sm focus:outline-none focus:border-[#00C853]/50 focus:ring-1 focus:ring-[#00C853]/25 transition-all"
                          required
                        />
                      </div>
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        className="w-full py-3.5 rounded-xl bg-[#00C853] text-black font-bold text-sm flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(0,200,83,0.35)] hover:shadow-[0_0_32px_rgba(0,200,83,0.55)] transition-all duration-300"
                      >
                        <Send size={15} />
                        {t("cities.form_submit")}
                      </motion.button>
                      <p className="text-white/25 text-xs text-center">
                        {t("cities.form_privacy")}
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>
      </Reveal>
    </main>
  );
}