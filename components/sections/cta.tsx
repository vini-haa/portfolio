"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Link } from "@/i18n/routing";

export function Cta() {
  const t = useTranslations("sections");

  return (
    <section className="px-6" id="contato">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-between py-8 gap-4"
        >
          <div>
            <span className="text-[10px] uppercase tracking-[2px] text-accent font-semibold">
              Editorial
            </span>
            <h3 className="font-display text-2xl font-bold">
              {t("cta_title")}
            </h3>
            <p className="text-sm text-text-secondary mt-1">
              {t("cta_description")}
            </p>
          </div>
          <Link
            href="/contact"
            className="px-7 py-2.5 bg-accent text-white text-[13px] font-semibold rounded hover:bg-accent-light transition-colors flex-shrink-0"
          >
            {t("cta_button")}
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
