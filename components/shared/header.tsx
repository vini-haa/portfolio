"use client";

import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/routing";
import { Link } from "@/i18n/routing";
import { LanguageToggle } from "./language-toggle";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", key: "home", section: "hero" },
  { href: "/projects", key: "projects", section: "projetos" },
  { href: "/studies", key: "studies", section: "estudos" },
  { href: "/about", key: "about", section: "skills" },
  { href: "/contact", key: "contact", section: "contato" },
] as const;

const days = [
  "Domingo",
  "Segunda",
  "Terca",
  "Quarta",
  "Quinta",
  "Sexta",
  "Sabado",
];
const months = [
  "Janeiro",
  "Fevereiro",
  "Marco",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

function getDateStr() {
  const d = new Date();
  return `${days[d.getDay()]}, ${d.getDate()} de ${months[d.getMonth()]} de ${d.getFullYear()}`;
}

export function Header() {
  const t = useTranslations("nav");
  const tHero = useTranslations("hero");
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dateStr, setDateStr] = useState("");
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    setDateStr(getDateStr());
  }, []);

  // Scroll spy — only on home page
  useEffect(() => {
    if (pathname !== "/") return;
    const sections = [
      "hero",
      "projetos",
      "estudos",
      "skills",
      "experiencia",
      "contato",
    ];
    function onScroll() {
      let current = "";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 80) current = id;
      }
      setActiveSection(current);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <header className="bg-bg-primary">
      {/* News ticker */}
      <div className="ticker-wrap overflow-hidden bg-text-primary text-white text-[14px] font-medium whitespace-nowrap py-1">
        <div className="inline-block animate-ticker ticker-content">
          {[1, 2].map((i) => (
            <span key={i}>
              <span className="inline-block bg-accent text-white text-[10px] font-bold px-2 py-0.5 mx-3 tracking-wider uppercase">
                Última hora
              </span>
              Desenvolvedor entrega feature antes do prazo
              <span className="inline-block w-1 h-1 rounded-full bg-accent mx-3 align-middle" />
              Café confirmado como combustível principal da equipe
              <span className="inline-block w-1 h-1 rounded-full bg-accent mx-3 align-middle" />
              Deploy na sexta-feira? Jamais
              <span className="inline-block w-1 h-1 rounded-full bg-accent mx-3 align-middle" />
              Bug em produção resolvido em tempo recorde — ninguém viu
              <span className="inline-block w-1 h-1 rounded-full bg-accent mx-3 align-middle" />
              Redis salva o dia: relatórios 40% mais rápidos
              <span className="inline-block w-1 h-1 rounded-full bg-accent mx-3 align-middle" />
            </span>
          ))}
        </div>
      </div>

      {/* Top bar — date + links */}
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-3 items-center py-2.5 text-xs text-text-muted">
        <span>{dateStr}</span>
        <span className="text-center text-sm font-bold tracking-tight text-accent">
          va
        </span>
        <div className="hidden sm:flex items-center gap-4 justify-end">
          <a
            href="https://github.com/vini-haa"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-secondary hover:text-accent transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/vinicius-henrique-b61541274/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-text-secondary hover:text-accent transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="mailto:vhandrade.a@outlook.com"
            className="text-text-secondary hover:text-accent transition-colors"
          >
            vhandrade.a@outlook.com
          </a>
        </div>
      </div>

      <hr className="border-border" />

      {/* Edition line */}
      <div className="text-center text-[11px] text-text-muted tracking-[1px] py-2.5 border-b border-border">
        Vol. 1 · Edição Nº 001 · Teresina, Piauí ·{" "}
        {dateStr
          ? dateStr.split(", ")[1]?.split(" de ").slice(1).join(" de ")
          : ""}
      </div>

      {/* Masthead */}
      <div className="max-w-[1200px] mx-auto px-6 py-5 text-center">
        <Link href="/" className="inline-block">
          <h1 className="font-display text-[44px] font-bold tracking-wide leading-none">
            Vinicius Andrade
          </h1>
        </Link>
        <p className="text-[13px] tracking-[3px] uppercase text-accent font-medium mt-2">
          {tHero("role").replace("// ", "")}
        </p>
      </div>

      {/* Nav strip — sticky with scroll spy */}
      <nav className="sticky top-0 z-50 bg-bg-primary/90 backdrop-blur-sm border-y border-border">
        <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-center h-10">
          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-7">
            {navItems.map(({ href, key, section }) => {
              const isActive =
                pathname === "/"
                  ? activeSection === section
                  : pathname === href || pathname.startsWith(href + "/");
              return (
                <li key={key}>
                  <Link
                    href={href}
                    className={cn(
                      "text-[13px] font-medium transition-colors relative pb-1",
                      isActive
                        ? "text-accent"
                        : "text-text-secondary hover:text-text-primary",
                    )}
                  >
                    {t(key)}
                    <span
                      className={cn(
                        "absolute bottom-0 left-0 right-0 h-[2px] bg-accent transition-transform origin-left",
                        isActive ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile */}
          <button
            className="md:hidden text-text-secondary hover:text-text-primary transition-colors mr-auto"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          <div className="ml-auto">
            <LanguageToggle />
          </div>
        </div>
      </nav>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="md:hidden border-b border-border bg-bg-primary px-6 py-3">
          <ul className="flex flex-col gap-1">
            {navItems.map(({ href, key }) => (
              <li key={key}>
                <Link
                  href={href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "block px-3 py-2 text-sm transition-colors",
                    pathname === href
                      ? "text-accent"
                      : "text-text-secondary hover:text-text-primary",
                  )}
                >
                  {t(key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
