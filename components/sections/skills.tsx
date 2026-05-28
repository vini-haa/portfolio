"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Link } from "@/i18n/routing";
import type { Database } from "@/lib/supabase/types";

type Skill = Database["public"]["Tables"]["skills"]["Row"];

interface SkillsProps {
  skills: Skill[];
}

const categoryOrder = [
  "backend",
  "frontend",
  "database",
  "infra",
  "automation",
  "ai",
] as const;

export function Skills({ skills }: SkillsProps) {
  const tSections = useTranslations("sections");
  const tCats = useTranslations("skills.categories");

  const grouped = categoryOrder
    .map((cat) => ({
      key: cat,
      label: tCats(cat),
      items: skills
        .filter((s) => s.category === cat)
        .sort((a, b) => a.order_index - b.order_index),
    }))
    .filter((g) => g.items.length > 0);

  return (
    <section className="px-6 border-b border-border" id="skills">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex items-baseline justify-between py-4">
          <div>
            <span className="text-[10px] uppercase tracking-[2px] text-accent font-semibold">
              Classificados
            </span>
            <h2 className="font-display text-lg font-bold">
              {tSections("skills")}
            </h2>
          </div>
        </div>
        <hr className="border-border" />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-7 py-5"
        >
          {grouped.map((group) => (
            <div key={group.key}>
              <h4 className="text-[10px] uppercase tracking-[1.5px] text-accent font-bold mb-2.5">
                {group.label}
              </h4>
              <ul className="text-[13px] text-text-secondary leading-[2.2]">
                {group.items.map((skill) => (
                  <li
                    key={skill.id}
                    className="hover:text-accent hover:pl-1.5 transition-all cursor-default"
                  >
                    {skill.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
