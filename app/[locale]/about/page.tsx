import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import Image from "next/image";
import {
  ArrowUpRight,
  MapPin,
  GraduationCap,
  Award,
  Languages,
} from "lucide-react";
import type { Metadata } from "next";

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "about" });
  return { title: t("title") };
}

const experience = [
  {
    company: "FADEX",
    role_pt: "Desenvolvedor Full Stack Pleno",
    role_en: "Mid-Level Full Stack Developer",
    period: "Mar 2026 → presente · Tempo integral",
    period_en: "Mar 2026 → present · Full-time",
    location: "",
    description_pt:
      "Cuido do desenvolvimento das aplicações do início ao fim — do banco de dados até a interface. Participo das decisões de arquitetura, faço code review e ajudo o time a manter o código organizado.\n\n• Construção de aplicações com Next.js, React e TypeScript, conectadas ao SQL Server via Prisma ORM.\n• Interfaces com Tailwind CSS e shadcn/ui, pensando em quem vai usar o sistema.\n• Docker pra garantir que o que funciona na minha máquina funciona em produção também.\n• Consumo e integração de APIs RESTful.",
    description_en:
      "I build the applications end to end — from database to UI. I take part in architecture decisions, do code reviews, and help the team keep the codebase clean and consistent.\n\n• Building apps with Next.js, React and TypeScript, connected to SQL Server via Prisma ORM.\n• UI with Tailwind CSS and shadcn/ui, designed with the end user in mind.\n• Docker to make sure what works on my machine works in production too.\n• RESTful API integration and consumption.",
    stack: [
      "TypeScript",
      "Next.js",
      "React",
      "Node.js",
      "SQL Server",
      "PostgreSQL",
      "Prisma ORM",
      "Redis",
      "Tailwind CSS",
      "shadcn/ui",
      "Docker",
    ],
  },
  {
    company: "FADEX",
    role_pt: "Assistente de TI",
    role_en: "IT Assistant",
    period: "Out 2025 → Mar 2026 · Tempo integral · 6 meses",
    period_en: "Oct 2025 → Mar 2026 · Full-time · 6 months",
    location: "",
    description_pt:
      "Trabalhei na ponte entre desenvolvimento e análise de dados: construindo as ferramentas que o time usava pra tomar decisão.\n\n• Dashboards em Next.js e TypeScript com Recharts e TanStack Table, integrados ao SQL Server via Prisma ORM — +50 usuários no dia a dia.\n• Otimização de queries SQL e cache com Redis, reduzindo em 40% o tempo de carregamento dos relatórios.\n• Tradução de requisitos de negócio em esquemas de dados e KPIs.\n• Documentação técnica e boas práticas em visualização de dados.",
    description_en:
      "I worked at the bridge between development and data analysis: building the tools the team used to make decisions.\n\n• Dashboards in Next.js and TypeScript with Recharts and TanStack Table, integrated with SQL Server via Prisma ORM — 50+ daily users.\n• SQL query optimization and Redis caching, cutting report loading time by 40%.\n• Translating business requirements into data schemas and KPIs.\n• Technical documentation and data visualization best practices.",
    stack: [
      "Python",
      "SQL Server",
      "PostgreSQL",
      "Prisma ORM",
      "Redis",
      "Power BI",
      "DAX",
      "TypeScript",
      "Next.js",
      "Recharts",
      "TanStack Table",
      "Tailwind CSS",
      "shadcn/ui",
      "Docker",
    ],
  },
  {
    company: "FADEX",
    role_pt: "Estagiário de TI",
    role_en: "IT Intern",
    period: "Mar 2024 → Out 2025 · Estágio · 1 ano 8 meses",
    period_en: "Mar 2024 → Oct 2025 · Internship · 1 year 8 months",
    location: "",
    description_pt:
      "Onde tudo começou. Entrei pra trabalhar com Business Intelligence e automação, e foi aqui que descobri que gostava de construir coisas.\n\n• Pipelines de dados com Python (Pandas) e Selenium — cortei 73% do esforço manual.\n• Métricas avançadas em DAX no Power BI, elevando a maturidade analítica da equipe.\n• Monitores automatizados que reduziram em 50% o tempo pra detectar anomalias.\n• Dashboards analíticos pra tomada de decisão.\n• Reuniões com áreas de negócio pra entender o que precisavam e transformar em análises.",
    description_en:
      "Where it all started. I joined to work with Business Intelligence and automation, and this is where I discovered I liked building things.\n\n• Data pipelines with Python (Pandas) and Selenium — cut 73% of manual effort.\n• Advanced DAX metrics in Power BI, raising the team's analytical maturity.\n• Automated monitors that reduced anomaly detection time by 50%.\n• Analytical dashboards for decision-making.\n• Meetings with business teams to understand their needs and turn them into analyses.",
    stack: [
      "Python",
      "Pandas",
      "Selenium",
      "Power BI",
      "DAX",
      "SQL Server",
      "Power Automate",
    ],
  },
  {
    company: "Período Sabático",
    role_pt: "Me aperfeiçoando pra mainha ter orgulho de mim",
    role_en: "Leveling up so my mom could be proud",
    period: "Jul 2022 → Fev 2024 · 1 ano 8 meses",
    period_en: "Jul 2022 → Feb 2024 · 1 year 8 months",
    location: "",
    description_pt:
      "Entrei na graduação de Engenharia de Software no iCEV, mergulhei em Python, SQL e fundamentos de computação. Também foi quando descobri que dados e programação eram o caminho — e que café era um investimento, não um gasto.",
    description_en:
      "Started my Software Engineering degree at iCEV, dove into Python, SQL, and CS fundamentals. This was also when I realized data and programming were my path — and that coffee was an investment, not an expense.",
    stack: ["Python", "SQL", "Git", "Engenharia de Software"],
  },
  {
    company: "Justa Fama Indústria e Comércio de Roupas",
    role_pt: "Estagiário",
    role_en: "Intern",
    period: "Jul 2021 → Jun 2022 · Estágio · 1 ano",
    period_en: "Jul 2021 → Jun 2022 · Internship · 1 year",
    location: "",
    description_pt:
      "Meu primeiro contato com o mundo real. Acompanhei engenheiros de produção pra identificar gargalos nos processos de fabricação. Organizei registros administrativos com Microsoft Office — parece simples, mas fez diferença no controle de produção.",
    description_en:
      "My first contact with the real world. I worked alongside production engineers to identify bottlenecks in manufacturing processes. Organized administrative records with Microsoft Office — sounds simple, but it made a real difference in production control.",
    stack: ["Microsoft Office", "Excel"],
  },
];

const certifications = [
  {
    name: "Memory Management in C",
    detail: "Boot.dev · Mar 2026",
  },
  {
    name: "AWS Academy Graduate — Data Engineering",
    detail: "Amazon Web Services · Set 2025",
  },
  {
    name: "AWS Academy Graduate — Cloud Foundations",
    detail: "Amazon Web Services · Mai 2025",
  },
  { name: "Machine Learning e Analise de Dados", detail: "ASIMOV" },
  {
    name: "Data Structures & Algorithms in Python",
    detail: "Boot.dev · Jan 2026",
  },
  { name: "Functional Programming in Python", detail: "Boot.dev · Out 2025" },
  {
    name: "Object Oriented Programming in Python",
    detail: "Boot.dev · Set 2025",
  },
  { name: "Learn Git", detail: "Boot.dev · Ago 2025" },
  { name: "Learn Linux", detail: "Boot.dev · Ago 2025" },
  { name: "Learn to Code in Python", detail: "Boot.dev · Jul 2025" },
  {
    name: "Analise de Dados com Excel e Power BI",
    detail: "Escola DNC · Abr 2025",
  },
  { name: "SQL para Analise de Dados", detail: "Escola DNC · Abr 2025" },
  {
    name: "Analista de Business Intelligence",
    detail: "Escola DNC · Abr 2025",
  },
];

const freelancePlatforms = [{ name: "Upwork", url: "https://www.upwork.com" }];

export default async function AboutPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "about" });

  return (
    <section className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid gap-12 lg:grid-cols-[280px_1fr]">
          {/* Sidebar */}
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="flex flex-col items-center lg:items-start gap-4">
              <div className="relative w-32 h-32 rounded-full overflow-hidden border-2 border-border bg-bg-secondary">
                <Image
                  src="/images/avatar.jpg"
                  alt="Vinicius Andrade"
                  width={128}
                  height={128}
                  className="object-cover"
                  priority
                />
              </div>
              <div className="text-center lg:text-left">
                <h2 className="font-display font-bold text-lg">
                  Vinicius Andrade
                </h2>
                <p className="text-sm text-accent font-display">
                  {"// Desenvolvedor Full Stack"}
                </p>
                <p className="text-sm text-accent font-display">
                  {"// Analista de Dados"}
                </p>
                <p className="text-sm text-accent font-display">
                  {"// Engenheiro de Software"}
                </p>
                <p className="text-xs text-text-muted mt-1 flex items-center gap-1 justify-center lg:justify-start">
                  <MapPin size={12} />
                  {t("location")}
                </p>
              </div>
              <div className="flex gap-3 mt-2">
                <a
                  href="https://github.com/vini-haa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-secondary hover:text-accent transition-colors"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/vinicius-henrique-b61541274/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-secondary hover:text-accent transition-colors"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-bold mb-8">
              {t("title")}
            </h1>

            {/* Bio */}
            <div className="space-y-4 text-text-secondary leading-relaxed mb-12">
              <p>{t("p1")}</p>
              <p>{t("p2")}</p>
              <p>{t("p3")}</p>
              <p>{t("p4")}</p>
            </div>

            {/* Experience */}
            <h2 className="text-xl font-display font-bold mb-6">
              {t("experience")}
            </h2>
            <div className="relative mb-12">
              <div className="absolute left-[7px] top-2 bottom-2 w-px bg-border" />
              <div className="space-y-6">
                {experience.map((exp, i) => {
                  const desc =
                    locale === "pt" ? exp.description_pt : exp.description_en;
                  const parts = desc.split("\n\n");
                  const intro = parts[0];
                  const bullets = parts[1]
                    ? parts[1]
                        .split("\n")
                        .filter((l: string) => l.startsWith("•"))
                        .map((l: string) => l.replace("• ", ""))
                    : [];

                  return (
                    <div key={i} className="flex gap-4">
                      <div className="relative z-10 mt-1.5 w-[15px] h-[15px] rounded-full border-2 border-accent bg-bg-primary flex-shrink-0" />
                      <div>
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <h3 className="font-display font-semibold">
                            {exp.company}
                          </h3>
                          <span className="text-xs text-text-muted font-display">
                            {locale === "pt" ? exp.period : exp.period_en}
                          </span>
                        </div>
                        <p className="text-sm text-accent mb-1">
                          {locale === "pt" ? exp.role_pt : exp.role_en}
                        </p>
                        {exp.location && (
                          <p className="text-xs text-text-muted mb-2">
                            {exp.location}
                          </p>
                        )}
                        <p className="text-sm text-text-secondary mb-2">
                          {intro}
                        </p>
                        {bullets.length > 0 && (
                          <ul className="text-sm text-text-secondary space-y-1 mb-3 list-disc list-inside">
                            {bullets.map((b: string, j: number) => (
                              <li key={j}>{b}</li>
                            ))}
                          </ul>
                        )}
                        {exp.stack && (
                          <div className="flex flex-wrap gap-1.5">
                            {exp.stack.map((tech: string) => (
                              <span
                                key={tech}
                                className="text-[11px] px-2 py-0.5 rounded bg-bg-tertiary text-text-muted border border-border"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Education */}
            <h2 className="text-xl font-display font-bold mb-4">
              {t("education")}
            </h2>
            <div className="flex items-start gap-3 mb-12 p-4 rounded-lg border border-border bg-bg-secondary/30">
              <GraduationCap
                size={18}
                className="text-accent mt-0.5 flex-shrink-0"
              />
              <div>
                <p className="font-display font-semibold text-sm">
                  {locale === "pt"
                    ? "Bacharelado em Engenharia de Software"
                    : "Bachelor in Software Engineering"}
                </p>
                <p className="text-sm text-text-secondary">
                  iCEV —{" "}
                  {locale === "pt" ? "previsão Dez 2026" : "expected Dec 2026"}
                </p>
              </div>
            </div>

            {/* Certifications */}
            <h2 className="text-xl font-display font-bold mb-4">
              {t("certifications")}
            </h2>
            <div className="space-y-2 mb-12">
              {certifications.map((cert) => (
                <div
                  key={`${cert.name}-${cert.detail}`}
                  className="flex items-start gap-3 p-3 rounded-lg border border-border bg-bg-secondary/30"
                >
                  <Award
                    size={16}
                    className="text-accent mt-0.5 flex-shrink-0"
                  />
                  <div>
                    <p className="font-display font-medium text-sm">
                      {cert.name}
                    </p>
                    <p className="text-xs text-text-muted">{cert.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Languages */}
            <h2 className="text-xl font-display font-bold mb-4">
              {t("languages")}
            </h2>
            <div className="flex gap-4 mb-12">
              <div className="flex items-start gap-3 p-3 rounded-lg border border-border bg-bg-secondary/30 flex-1">
                <Languages
                  size={16}
                  className="text-accent mt-0.5 flex-shrink-0"
                />
                <div>
                  <p className="font-display font-medium text-sm">
                    {locale === "pt" ? "Portugues" : "Portuguese"}
                  </p>
                  <p className="text-xs text-text-muted">
                    {locale === "pt" ? "Nativo" : "Native"}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg border border-border bg-bg-secondary/30 flex-1">
                <Languages
                  size={16}
                  className="text-accent mt-0.5 flex-shrink-0"
                />
                <div>
                  <p className="font-display font-medium text-sm">
                    {locale === "pt" ? "Ingles" : "English"}
                  </p>
                  <p className="text-xs text-text-muted">
                    {locale === "pt" ? "Intermediario" : "Intermediate"}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 rounded-lg border border-border bg-bg-secondary/30 flex-1">
                <Languages
                  size={16}
                  className="text-accent mt-0.5 flex-shrink-0"
                />
                <div>
                  <p className="font-display font-medium text-sm">
                    {locale === "pt" ? "Espanhol" : "Spanish"}
                  </p>
                  <p className="text-xs text-text-muted">
                    {locale === "pt" ? "Intermediario" : "Intermediate"}
                  </p>
                </div>
              </div>
            </div>

            {/* Freelance platforms */}
            <h2 className="text-xl font-display font-bold mb-4">
              {t("platforms")}
            </h2>
            <div className="flex flex-wrap gap-3">
              {freelancePlatforms.map((p) => (
                <a
                  key={p.name}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm rounded-lg border border-border hover:border-border-hover text-text-secondary hover:text-text-primary transition-colors"
                >
                  {p.name}
                  <ArrowUpRight size={12} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
