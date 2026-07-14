"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { MessageCircle as Twitter, Briefcase as Linkedin, Globe as Facebook, Camera as Instagram, Mail, ArrowRight } from 'lucide-react';
import { navLinks, BRAND } from "@/lib/data";
import { useTranslations } from "next-intl";

const footerSections = [
  {
    titleKey: "footer.company",
    links: [
      { labelKey: "footer.about", href: "/" },
      { labelKey: "footer.for_drivers", href: "/for-drivers" },
      { labelKey: "footer.safety", href: "/safety" },
      { labelKey: "footer.cities", href: "/cities" },
    ],
  },
  {
    titleKey: "footer.support",
    links: [
      { labelKey: "footer.help_center", href: "#" },
      { labelKey: "footer.contact", href: "#" },
      { labelKey: "footer.driver_support", href: "#" },
      { labelKey: "footer.report_issue", href: "#" },
    ],
  },
  {
    titleKey: "footer.legal",
    links: [
      { labelKey: "footer.privacy", href: "#" },
      { labelKey: "footer.terms", href: "#" },
      { labelKey: "footer.cookies", href: "#" },
      { labelKey: "footer.accessibility", href: "#" },
    ],
  },
];

const socialLinks = [
  { icon: Twitter, href: BRAND.twitter, label: "Twitter" },
  { icon: Facebook, href: BRAND.facebook, label: "Facebook" },
  { icon: Instagram, href: BRAND.instagram, label: "Instagram" },
  { icon: Linkedin, href: BRAND.linkedin, label: "LinkedIn" },
];

export default function Footer() {
  const t = useTranslations();
  const pathname = usePathname();

  const getLinkHref = (href: string) => {
    if (href.startsWith("#")) {
      return pathname === "/" ? href : `/${href}`;
    }
    return href;
  };

  return (
    <footer className="bg-[#080810] border-t border-white/10">
      {/* Newsletter strip */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-white font-bold text-lg">{t("footer.newsletter_title")}</p>
              <p className="text-white/50 text-sm mt-1">{t("footer.newsletter_sub")}</p>
            </div>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex gap-2 w-full md:w-auto"
            >
              <input
                type="email"
                placeholder={t("footer.email_placeholder")}
                className="flex-1 md:w-64 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[#00C853]/50 focus:ring-1 focus:ring-[#00C853]/30 transition-all"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-4 py-2.5 rounded-xl bg-[#00C853] text-black font-bold text-sm flex items-center gap-1.5 shadow-[0_0_16px_rgba(0,200,83,0.3)] hover:shadow-[0_0_24px_rgba(0,200,83,0.5)] transition-all"
              >
                {t("footer.subscribe")} <ArrowRight size={14} />
              </motion.button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4 group w-fit">
              <div className="w-8 h-8 rounded-lg bg-[#00C853] flex items-center justify-center shadow-[0_0_16px_rgba(0,200,83,0.4)]">
                <span className="text-black font-black text-sm">iD</span>
              </div>
              <span className="font-black text-xl tracking-tight text-white">
                {t("nav.brand")}
              </span>
            </Link>
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              {t("footer.brand_desc")}
            </p>
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.12, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#00C853] hover:border-[#00C853]/30 hover:bg-[#00C853]/10 transition-all duration-200"
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
            <a
              href={`mailto:${BRAND.supportEmail}`}
              className="flex items-center gap-2 mt-4 text-white/40 hover:text-white/70 text-sm transition-colors"
            >
              <Mail size={14} />
              {BRAND.supportEmail}
            </a>
          </div>

          {/* Link columns */}
          {footerSections.map((section) => (
            <div key={section.titleKey}>
              <p className="text-white font-semibold text-sm mb-4 tracking-wide uppercase">
                {t(section.titleKey)}
              </p>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.labelKey}>
                    <Link
                      href={getLinkHref(link.href)}
                      className="text-white/45 hover:text-white text-sm transition-colors duration-200"
                    >
                      {t(link.labelKey)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">
            {t("footer.copyright", { year: 2025 })}
          </p>
          <div className="flex items-center gap-4">
            <Link href="#" className="text-white/30 hover:text-white/60 text-xs transition-colors">
              {t("footer.privacy")}
            </Link>
            <Link href="#" className="text-white/30 hover:text-white/60 text-xs transition-colors">
              {t("footer.terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}