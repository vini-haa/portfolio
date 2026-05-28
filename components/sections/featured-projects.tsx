"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@/i18n/routing";
import { useState, useEffect, useCallback } from "react";
import type { Database } from "@/lib/supabase/types";

type Project = Database["public"]["Tables"]["projects"]["Row"];

interface FeaturedProjectsProps {
  projects: Project[];
}

const AUTO_PLAY_MS = 5000;

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  const t = useTranslations("projects");
  const tSections = useTranslations("sections");
  const locale = useLocale();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(
    () => setActive((i) => (i + 1) % projects.length),
    [projects.length],
  );

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, AUTO_PLAY_MS);
    return () => clearInterval(timer);
  }, [paused, next]);

  const p = projects[active];
  const title = locale === "pt" ? p.title_pt : p.title_en;
  const summary = locale === "pt" ? p.summary_pt : p.summary_en;
  const result = locale === "pt" ? p.result_pt : p.result_en;

  const getBadge = (project: Project) => {
    if (project.slug === "predicao-cliques-anuncios") return t("fun_project");
    if (project.most_viewed) return t("most_viewed");
    return null;
  };

  const badge = getBadge(p);

  return (
    <section
      className="px-6 border-b border-border"
      id="projetos"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="max-w-[1200px] mx-auto">
        {/* Section header */}
        <div className="flex items-baseline justify-between py-4">
          <div>
            <span className="text-[10px] uppercase tracking-[2px] text-accent font-semibold">
              Reportagem
            </span>
            <h2 className="font-display text-lg font-bold">
              {tSections("featured_projects")}
            </h2>
          </div>
          <Link
            href="/projects"
            className="text-xs text-accent hover:opacity-70 transition-opacity"
          >
            {tSections("view_all_projects")} ›
          </Link>
        </div>
        <hr className="border-border" />

        {/* Split View Carousel */}
        <div className="py-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="grid md:grid-cols-2 gap-0"
            >
              {/* Left — Screenshot */}
              <div className="h-[320px] md:h-[380px] bg-bg-tertiary border border-border border-r-0 flex items-center justify-center text-text-muted text-sm overflow-hidden">
                {p.screenshot ? (
                  <img
                    src={p.screenshot}
                    alt={title ?? ""}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-xs tracking-wider uppercase">
                    Screenshot do projeto
                  </span>
                )}
              </div>

              {/* Right — Info */}
              <div className="border border-border p-8 flex flex-col justify-center">
                {badge && (
                  <span className="inline-block text-[10px] uppercase tracking-[0.8px] px-2.5 py-0.5 text-accent border border-accent-border rounded-sm mb-3 w-fit relative overflow-hidden">
                    <span className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-accent/[0.12] to-transparent animate-shimmer" />
                    {badge}
                  </span>
                )}
                <Link href={`/projects/${p.slug}`}>
                  <h3 className="font-display text-[26px] font-bold leading-tight mb-1.5 hover:text-accent transition-colors">
                    {title}
                  </h3>
                </Link>
                <p className="text-xs text-text-muted mb-3">
                  {new Date(p.created_at).getFullYear()} ·{" "}
                  {p.stack?.slice(0, 4).join(", ")}
                </p>
                {summary && (
                  <p className="text-[15px] text-text-secondary leading-relaxed mb-3">
                    {summary}
                  </p>
                )}
                {result && (
                  <div className="text-[13px] text-accent font-medium px-3 py-2 bg-accent-glow border-l-[3px] border-accent mb-4">
                    → {result}
                  </div>
                )}
                {p.stack && p.stack.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {p.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] px-2.5 py-0.5 bg-bg-tertiary border border-border text-text-secondary rounded-sm hover:border-accent-border hover:text-accent transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation strip */}
          <div className="flex border border-border border-t-0">
            {projects.map((project, i) => {
              const pTitle =
                locale === "pt" ? project.title_pt : project.title_en;
              const isActive = i === active;
              const pBadge = getBadge(project);
              return (
                <button
                  key={project.id}
                  onClick={() => setActive(i)}
                  className={`flex-1 text-left px-4 py-3.5 transition-colors ${
                    i < projects.length - 1 ? "border-r border-border" : ""
                  } ${isActive ? "bg-accent-glow border-b-2 border-b-accent" : "hover:bg-bg-secondary"}`}
                >
                  {pBadge && !isActive && (
                    <span className="text-[9px] uppercase tracking-wider text-accent block mb-0.5">
                      {pBadge}
                    </span>
                  )}
                  <h4
                    className={`font-display text-[14px] font-bold leading-snug transition-colors ${
                      isActive ? "text-accent" : ""
                    }`}
                  >
                    {pTitle}
                  </h4>
                  <p className="text-[10px] text-text-muted mt-0.5">
                    {project.stack?.slice(0, 2).join(" · ")}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Progress bar */}
          <div className="h-[2px] bg-border">
            <motion.div
              className="h-full bg-accent"
              initial={{ width: 0 }}
              animate={{
                width: paused
                  ? `${((active + 1) / projects.length) * 100}%`
                  : "100%",
              }}
              transition={
                paused
                  ? { duration: 0.2 }
                  : { duration: AUTO_PLAY_MS / 1000, ease: "linear" }
              }
              key={`progress-${active}-${paused}`}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
