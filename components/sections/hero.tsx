"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Link } from "@/i18n/routing";
import CountUp from "react-countup";
import { useState, useEffect, useCallback } from "react";

interface HeroProps {
  availabilityStatus: string;
}

export function Hero({ availabilityStatus }: HeroProps) {
  const t = useTranslations("hero");
  const tAvail = useTranslations("availability");
  const tStats = useTranslations("stats");

  const status = availabilityStatus as "available" | "busy" | "consulting";
  const dotColor =
    status === "available"
      ? "bg-emerald-400"
      : status === "consulting"
        ? "bg-yellow-400"
        : "bg-red-400";

  return (
    <section className="px-6 border-b-[3px] border-text-primary" id="hero">
      <div className="max-w-[1200px] mx-auto">
        {/* Availability bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 py-2.5 text-[13px] text-text-secondary"
        >
          <span className="relative flex h-2 w-2">
            <span
              className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${dotColor} animate-glow`}
            />
            <span
              className={`relative inline-flex h-2 w-2 rounded-full ${dotColor}`}
            />
          </span>
          {tAvail(status)}
        </motion.div>

        <hr className="border-border" />

        {/* 2-column hero grid */}
        <div className="grid md:grid-cols-[1.6fr_1px_1fr] gap-0 py-7">
          {/* Left — main content */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="md:pr-8"
          >
            <TypingTitle text={t("description")} />
            <p className="text-base text-text-secondary leading-relaxed mt-4 mb-4 max-w-lg">
              {t("role").replace("// ", "")}
            </p>
            <div className="text-xs text-text-muted tracking-wide mb-5">
              <span className="text-accent font-semibold">Next.js</span>
              {" · "}
              <span className="text-accent font-semibold">TypeScript</span>
              {" · "}
              <span className="text-accent font-semibold">Python</span>
              {" · "}
              <span className="text-accent font-semibold">SQL Server</span>
              {" · "}
              <span className="text-accent font-semibold">AWS</span>
            </div>
            <div className="flex gap-3">
              <Link
                href="/projects"
                className="px-6 py-2.5 bg-text-primary text-white text-[13px] font-semibold rounded hover:opacity-80 transition-all hover:-translate-y-px hover:shadow-lg"
              >
                {t("cta_projects")}
              </Link>
              <Link
                href="/contact"
                className="px-6 py-2.5 border border-border text-text-primary text-[13px] font-semibold rounded hover:border-accent-border hover:text-accent transition-colors"
              >
                {t("cta_contact")}
              </Link>
            </div>
          </motion.div>

          {/* Divider */}
          <div className="hidden md:block bg-border" />

          {/* Right — stats */}
          <div className="md:pl-8 mt-8 md:mt-0">
            <StatItem
              end={73}
              suffix="%"
              label={tStats("effort_label")}
              barWidth={73}
              delay={0.1}
            />
            <StatItem
              end={40}
              suffix="%"
              label={tStats("loading_label")}
              barWidth={40}
              delay={0.2}
            />
            <StatItem
              end={50}
              suffix="+"
              label={tStats("users_label")}
              barWidth={60}
              delay={0.3}
            />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-[13px] text-text-muted leading-relaxed border-t border-border pt-4 mt-2"
            >
              <a
                href="https://github.com/vini-haa"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-accent transition-colors"
              >
                GitHub
              </a>
              {" · "}
              <a
                href="https://www.linkedin.com/in/vinicius-henrique-b61541274/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-secondary hover:text-accent transition-colors"
              >
                LinkedIn
              </a>
              {" · "}
              <a
                href="mailto:vhandrade.a@outlook.com"
                className="text-text-secondary hover:text-accent transition-colors"
              >
                Email
              </a>
              <br />
              Brasil
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Typing effect ── */
function TypingTitle({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let i = 0;
    setDisplayed("");
    setShowCursor(true);

    const timer = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(timer);
        setTimeout(() => setShowCursor(false), 2000);
      }
    }, 40);

    return () => clearInterval(timer);
  }, [text]);

  return (
    <h2 className="font-display text-[40px] sm:text-[44px] font-bold leading-[1.08] tracking-tight min-h-[96px]">
      {displayed || "\u00A0"}
      {showCursor && (
        <span className="inline-block w-[2px] h-[0.85em] bg-accent ml-0.5 align-text-bottom animate-pulse" />
      )}
    </h2>
  );
}

/* ── Stat with CountUp + progress bar ── */
function StatItem({
  end,
  suffix,
  label,
  barWidth,
  delay,
}: {
  end: number;
  suffix: string;
  label: string;
  barWidth: number;
  delay: number;
}) {
  const [inView, setInView] = useState(false);
  const [barActive, setBarActive] = useState(false);
  const [countStarted, setCountStarted] = useState(false);

  const handleViewport = useCallback(() => {
    if (!inView) {
      setInView(true);
      setTimeout(() => setBarActive(true), 300);
    }
  }, [inView]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      onViewportEnter={handleViewport}
      className="mb-5"
    >
      <CountUp
        end={end}
        suffix={suffix}
        duration={1.5}
        start={0}
        useEasing
        startOnMount={false}
      >
        {({ countUpRef, start }) => {
          // Start count only once when in view
          if (inView && !countStarted) {
            setTimeout(() => {
              start();
              setCountStarted(true);
            }, 0);
          }
          return (
            <span
              ref={countUpRef}
              className="font-display text-[48px] font-bold leading-none bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent"
            />
          );
        }}
      </CountUp>
      <div className="text-[13px] text-text-muted mt-1">{label}</div>
      <div className="h-[3px] bg-bg-tertiary rounded-sm mt-1.5 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-accent to-accent-light rounded-sm transition-all duration-1000 ease-out"
          style={{ width: barActive ? `${barWidth}%` : "0%" }}
        />
      </div>
    </motion.div>
  );
}
