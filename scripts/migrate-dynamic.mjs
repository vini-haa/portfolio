import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://rxrlkeduivuqfutatwbf.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ4cmxrZWR1aXZ1cWZ1dGF0d2JmIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NDU0MzMwMiwiZXhwIjoyMDkwMTE5MzAyfQ.sxzne6REJ8MyfvRAs1mfB0cVCbC3goxsb92XGEBS4oM'
);

async function run() {
  // Seed JSON settings for hero, stats, about, links
  const settings = [
    {
      key: 'hero_config',
      value: JSON.stringify({
        name: 'Vinicius Andrade',
        role_pt: '// Analista de Dados & BI',
        role_en: '// Data & BI Analyst',
        description_pt: 'Transformo dados operacionais em decisoes. Especialista em dashboards, pipelines Python e agentes de IA aplicados a negocios reais.',
        description_en: 'I turn operational data into decisions. Specialist in dashboards, Python pipelines, and AI agents applied to real business problems.',
        cta_projects_pt: 'Ver projetos',
        cta_projects_en: 'View projects',
        cta_contact_pt: 'Entrar em contato',
        cta_contact_en: 'Get in touch',
      }),
    },
    {
      key: 'stats_config',
      value: JSON.stringify([
        { value: '73%', label_pt: 'reducao de esforco manual', label_en: 'manual effort reduced' },
        { value: '40%', label_pt: 'carregamento mais rapido', label_en: 'faster loading' },
        { value: '50+', label_pt: 'usuarios atendidos', label_en: 'users served' },
      ]),
    },
    {
      key: 'links_config',
      value: JSON.stringify([
        { name: 'GitHub', url: 'https://github.com/vini-haa', visible: true },
        { name: 'LinkedIn', url: 'https://www.linkedin.com/in/vinicius-henrique-b61541274/', visible: true },
        { name: 'Email', url: 'mailto:vhandrade.a@outlook.com', visible: true },
        { name: 'Upwork', url: 'https://www.upwork.com', visible: true },
      ]),
    },
    {
      key: 'about_config',
      value: JSON.stringify({
        p1_pt: 'Sou Vinicius Andrade, Analista de Dados e BI baseado em Timon, MA. Trabalho na FADEX — fundacao que apoia instituicoes federais de ensino como UFPI e IFPI — onde construo dashboards, pipelines de dados e agentes de IA que transformam dados operacionais em decisoes.',
        p1_en: "I'm Vinicius Andrade, a Data & BI Analyst based in Timon, Brazil. I work at FADEX — a foundation supporting federal educational institutions including UFPI and IFPI — where I build dashboards, data pipelines, and AI agents that turn operational data into decisions.",
        p2_pt: 'Meu trabalho vive na intersecao entre dados e produto. Ja reduzi em 73% o esforco manual de ingestao de dados com Python e Selenium, otimizei queries SQL que cortaram 40% do tempo de carregamento de relatorios Power BI, e construi monitores automatizados que detectam anomalias 50% mais rapido.',
        p2_en: "My work lives at the intersection of data and product. I've reduced manual data ingestion effort by 73% using Python and Selenium, optimized SQL queries that cut Power BI report loading time by 40%, and built automated monitors that detect anomalies 50% faster.",
        p3_pt: 'Trabalho com Python, SQL e Power BI no dia a dia — e cada vez mais com LLMs e agentes de IA para automatizar analises que antes exigiam horas de trabalho manual.',
        p3_en: 'I work with Python, SQL, and Power BI daily — and increasingly with LLMs and AI agents to automate analyses that used to require hours of manual work.',
        p4_pt: 'Estou disponivel para projetos freelance de analise de dados, dashboards, pipelines e agentes de IA. Respondo rapido e entrego com documentacao.',
        p4_en: "I'm available for freelance projects involving data analysis, dashboards, pipelines, and AI agents. I respond quickly and deliver with documentation.",
        location_pt: 'Timon, MA — Brasil',
        location_en: 'Timon, MA — Brazil',
      }),
    },
    {
      key: 'experience_config',
      value: JSON.stringify([
        {
          company: 'FADEX',
          role_pt: 'Assistente de TI / Analista de Dados',
          role_en: 'IT Assistant / Data Analyst',
          period_pt: 'Out 2025 → presente',
          period_en: 'Oct 2025 → present',
          description_pt: 'Dashboards em Next.js/TypeScript com Recharts e TanStack Table, integrados ao SQL Server via Prisma ORM para +50 usuarios. Otimizacao de queries SQL com Redis — reducao de 40% no carregamento Power BI. Traducao de requisitos de negocio em KPIs para relatorios financeiros.',
          description_en: 'Next.js/TypeScript dashboards with Recharts and TanStack Table, integrated with SQL Server via Prisma ORM for 50+ users. SQL query optimization with Redis — 40% reduction in Power BI loading time. Translation of business requirements into KPIs for financial reports.',
        },
        {
          company: 'FADEX',
          role_pt: 'Estagiario de BI e Automacao',
          role_en: 'BI & Automation Intern',
          period_pt: 'Mar 2024 → Out 2025',
          period_en: 'Mar 2024 → Oct 2025',
          description_pt: 'Pipelines com Python (Pandas) e Selenium — reducao de 73% no esforco manual. Metricas avancadas em DAX no Power BI. Monitores automatizados — reducao de 50% no tempo de deteccao de anomalias.',
          description_en: 'Pipelines with Python (Pandas) and Selenium — 73% reduction in manual effort. Advanced DAX metrics in Power BI. Automated monitors — 50% reduction in anomaly detection time.',
        },
        {
          company: 'Justa Fama',
          role_pt: 'Estagiario de Producao',
          role_en: 'Production Intern',
          period_pt: 'Jul 2021 → Jun 2022',
          period_en: 'Jul 2021 → Jun 2022',
          description_pt: 'Apoio a engenheiros de producao na identificacao de ineficiencias. Implementacao de registros administrativos com Microsoft Office para controle de producao e tomada de decisoes gerenciais.',
          description_en: 'Supported production engineers in identifying inefficiencies. Implemented administrative records with Microsoft Office for production control and managerial decision-making.',
        },
      ]),
    },
    {
      key: 'certifications_config',
      value: JSON.stringify([
        { name: 'AWS Academy Graduate — Data Engineering', detail: 'Amazon Web Services · Set 2025' },
        { name: 'AWS Academy Graduate — Cloud Foundations', detail: 'Amazon Web Services · Mai 2025' },
        { name: 'Data Structures & Algorithms in Python', detail: 'Boot.dev · Jan 2026' },
        { name: 'Functional Programming in Python', detail: 'Boot.dev · Out 2025' },
        { name: 'Object Oriented Programming in Python', detail: 'Boot.dev · Set 2025' },
        { name: 'Learn Git', detail: 'Boot.dev · Ago 2025' },
        { name: 'Learn Linux', detail: 'Boot.dev · Ago 2025' },
        { name: 'Learn to Code in Python', detail: 'Boot.dev · Jul 2025' },
        { name: 'Analise de Dados com Excel e Power BI', detail: 'Escola DNC · Abr 2025' },
        { name: 'SQL para Analise de Dados', detail: 'Escola DNC · Abr 2025' },
        { name: 'Analista de Business Intelligence', detail: 'Escola DNC · Abr 2025' },
      ]),
    },
  ];

  for (const s of settings) {
    const { error } = await supabase
      .from('settings')
      .upsert({ key: s.key, value: s.value }, { onConflict: 'key' });
    console.log(`${s.key}:`, error ? error.message : 'OK');
  }

  // 3. Add badge columns via direct SQL (try the sql editor approach)
  // Since we can't run ALTER TABLE via the client, we'll handle badges
  // by storing them in a settings key per project
  const badges = {
    'ai-agent-gemini': { pt: 'Meu orgulho', en: 'My pride' },
    'predicao-cliques-anuncios': { pt: 'Esse foi massa de fazer', en: 'This one was fun to build' },
  };

  const { error: badgeErr } = await supabase
    .from('settings')
    .upsert({ key: 'project_badges', value: JSON.stringify(badges) }, { onConflict: 'key' });
  console.log('project_badges:', badgeErr ? badgeErr.message : 'OK');
}

run();
