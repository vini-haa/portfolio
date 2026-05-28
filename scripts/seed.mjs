import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://rxrlkeduivuqfutatwbf.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ4cmxrZWR1aXZ1cWZ1dGF0d2JmIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NDU0MzMwMiwiZXhwIjoyMDkwMTE5MzAyfQ.sxzne6REJ8MyfvRAs1mfB0cVCbC3goxsb92XGEBS4oM'
);

const projects = [
  {
    slug: 'carbon-agro-exchange',
    title_pt: 'Carbon.Agro Exchange',
    title_en: 'Carbon.Agro Exchange',
    summary_pt: 'Plataforma pra tokenizar e negociar créditos de carbono com validação geoespacial automática. O projeto mais ambicioso que já fiz.',
    summary_en: 'Platform to tokenize and trade carbon credits with automatic geospatial validation. The most ambitious project I\'ve built.',
    body_pt: '<h2>O problema</h2><p>O mercado de créditos de carbono no Brasil é fragmentado. Pequenos produtores rurais não conseguem acessar, e a validação de terras contra áreas protegidas é manual e demorada.</p><h2>O que construí</h2><p>Uma plataforma B2B que conecta produtores rurais a empresas ESG. O produtor faz upload da geometria do terreno em GeoJSON e o sistema valida automaticamente contra Terras Indígenas (FUNAI) e Unidades de Conservação (ICMBio) via PostGIS.</p><h3>O que ficou legal</h3><ul><li><strong>Validação espacial em tempo real:</strong> upload de GeoJSON → análise automática de sobreposição</li><li><strong>Matching engine FIFO:</strong> agrega créditos de vários produtores pra atender ordens grandes</li><li><strong>Credit splitting:</strong> fracionamento automático pra negociação flexível</li><li><strong>Certificado ESG digital:</strong> com métricas de impacto (carros retirados, árvores equivalentes)</li></ul><p>Foi o projeto onde mais aprendi sobre modelagem de domínio complexo. Cada regra de negócio era um mini-desafio.</p>',
    body_en: '<h2>The problem</h2><p>Brazil\'s carbon credit market is fragmented. Small rural producers can\'t access it, and land validation against protected areas is manual and slow.</p><h2>What I built</h2><p>A B2B platform connecting rural producers to ESG companies. The producer uploads terrain geometry as GeoJSON and the system automatically validates against Indigenous Lands (FUNAI) and Conservation Units (ICMBio) via PostGIS.</p><h3>What turned out cool</h3><ul><li><strong>Real-time spatial validation:</strong> GeoJSON upload → automatic overlap analysis</li><li><strong>FIFO matching engine:</strong> aggregates credits from multiple producers to fill large orders</li><li><strong>Credit splitting:</strong> automatic fractionation for flexible trading</li><li><strong>Digital ESG certificate:</strong> with impact metrics (cars removed, equivalent trees)</li></ul><p>This was the project where I learned the most about complex domain modeling. Every business rule was a mini-challenge.</p>',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'PostGIS', 'Streamlit', 'Docker', 'SQLAlchemy', 'JWT'],
    result_pt: 'Plataforma completa com matching engine, validação geoespacial e dashboard RBAC',
    result_en: 'Full platform with matching engine, geospatial validation, and RBAC dashboard',
    github_url: 'https://github.com/vini-haa/co2',
    category: 'tool',
    featured: false,
    most_viewed: false,
    order_index: 1,
    published: true,
  },
  {
    slug: 'ai-agent-gemini',
    title_pt: 'Agente de IA Autônomo com Gemini',
    title_en: 'Autonomous AI Agent with Gemini',
    summary_pt: 'Agente CLI que recebe um prompt em português e sai mexendo no código sozinho. Sim, ele funciona. Não, ele não vai roubar seu emprego (ainda).',
    summary_en: 'CLI agent that takes a prompt in plain language and starts modifying code on its own. Yes, it works. No, it won\'t steal your job (yet).',
    body_pt: '<h2>A ideia</h2><p>Queria entender como agentes de IA funcionam por dentro — não só usar, mas construir um do zero. O resultado é um CLI em Python que recebe comandos tipo "corrija esse bug" ou "refatore essa função" e executa as tarefas sozinho.</p><h3>Como funciona</h3><ul><li><strong>Loop contínuo:</strong> prompt → decisão da IA → chamada de ferramenta → resultado → próxima decisão</li><li><strong>Sandbox:</strong> tudo roda dentro de um diretório específico — ele não vai deletar seu sistema (espero)</li><li><strong>4 ferramentas:</strong> listar arquivos, ler conteúdo, escrever arquivo, executar Python</li><li><strong>Modo verbose:</strong> dá pra ver o "pensamento" do agente em tempo real, o que é fascinante e assustador ao mesmo tempo</li></ul><p>O modelo por trás é o Gemini 2.0 Flash com function calling. Foi o projeto que mais me ensinou sobre como LLMs tomam decisões.</p>',
    body_en: '<h2>The idea</h2><p>I wanted to understand how AI agents work under the hood — not just use them, but build one from scratch. The result is a Python CLI that takes commands like "fix this bug" or "refactor this function" and executes them autonomously.</p><h3>How it works</h3><ul><li><strong>Continuous loop:</strong> prompt → AI decision → tool call → result → next decision</li><li><strong>Sandbox:</strong> everything runs inside a specific directory — it won\'t delete your system (I hope)</li><li><strong>4 tools:</strong> list files, read content, write file, run Python</li><li><strong>Verbose mode:</strong> you can watch the agent\'s "thinking" in real time, which is both fascinating and terrifying</li></ul><p>The model behind it is Gemini 2.0 Flash with function calling. This was the project that taught me the most about how LLMs make decisions.</p>',
    stack: ['Python', 'Google Gemini API', 'Function Calling', 'CLI'],
    result_pt: 'Agente funcional que corrige bugs e escreve código via linguagem natural',
    result_en: 'Functional agent that fixes bugs and writes code via natural language',
    github_url: 'https://github.com/vini-haa/ai-agent-project',
    category: 'ai',
    featured: true,
    most_viewed: true,
    order_index: 2,
    published: true,
  },
  {
    slug: 'predicao-cliques-anuncios',
    title_pt: 'Predição de Cliques em Anúncios',
    title_en: 'Ad Click Prediction',
    summary_pt: 'Pipeline de ML pra prever se alguém vai clicar num anúncio. Spoiler: a Regressão Logística ganhou do XGBoost.',
    summary_en: 'ML pipeline to predict whether someone will click an ad. Spoiler: Logistic Regression beat XGBoost.',
    body_pt: '<h2>A pergunta</h2><p>"Com base no perfil e comportamento de um usuário, qual a chance dele clicar num anúncio?" Se você responde isso bem, equipes de marketing economizam muito dinheiro.</p><h3>O que fiz</h3><ul><li><strong>Preparação:</strong> limpeza de features de alta cardinalidade, engenharia de features temporais (hora, dia da semana, mês)</li><li><strong>Exploração:</strong> análise completa com correlações e distribuições — o tipo de coisa que parece chata mas que muda o resultado final</li><li><strong>Modelagem:</strong> testei Regressão Logística, Random Forest, XGBoost e SVM</li><li><strong>Resultado:</strong> a Regressão Logística otimizada chegou a AUC de 0.998 — às vezes o modelo simples ganha</li><li><strong>Interpretabilidade:</strong> SHAP pra explicar quais features mais importam</li></ul>',
    body_en: '<h2>The question</h2><p>"Based on a user\'s profile and behavior, what\'s the chance they\'ll click an ad?" Answer this well and marketing teams save a lot of money.</p><h3>What I did</h3><ul><li><strong>Preparation:</strong> cleaned high-cardinality features, temporal feature engineering (hour, day of week, month)</li><li><strong>Exploration:</strong> full analysis with correlations and distributions — the kind of stuff that seems boring but changes the final result</li><li><strong>Modeling:</strong> tested Logistic Regression, Random Forest, XGBoost, and SVM</li><li><strong>Result:</strong> optimized Logistic Regression reached AUC of 0.998 — sometimes the simple model wins</li><li><strong>Interpretability:</strong> SHAP to explain which features matter most</li></ul>',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Jupyter', 'XGBoost', 'SHAP'],
    result_pt: 'AUC de 0.998 — às vezes o modelo simples ganha',
    result_en: 'AUC of 0.998 — sometimes the simple model wins',
    github_url: 'https://github.com/vini-haa/logistic-regression-ads-portfolio',
    category: 'ai',
    featured: true,
    most_viewed: false,
    order_index: 3,
    published: true,
  },
  {
    slug: 'analise-roubos-piaui',
    title_pt: 'Onde roubam celulares no Piauí?',
    title_en: 'Where do phone robberies happen in Piauí?',
    summary_pt: 'Análise exploratória de dados criminais do Piauí em 2024. Os dados contam histórias que ninguém está prestando atenção.',
    summary_en: 'Exploratory analysis of crime data in Piauí (2024). The data tells stories nobody\'s paying attention to.',
    body_pt: '<h2>A pergunta</h2><p>"Onde e quando os roubos de celulares são mais prováveis de acontecer?" Dados públicos do Piauí, 2024. O objetivo era transformar planilhas brutas em insights que sirvam pra alguma coisa.</p><h3>O que os dados mostraram</h3><ul><li><strong>Horário de pico:</strong> 19h-21h concentra ~20% das ocorrências — sair do trabalho com celular na mão é arriscado</li><li><strong>Geografia:</strong> 83,2% em Teresina. Bairros Santa Maria, Angelim e Centro lideram</li><li><strong>Perfil:</strong> homens (62,8%), pardos (67,5%), 18-45 anos (71,4%)</li><li><strong>Detalhe curioso:</strong> mulheres vítimas são mais jovens (moda 19 anos) que homens (moda 28 anos)</li></ul><p>O pipeline de ETL foi a parte que mais deu trabalho — os dados brutos estavam num estado que só quem já limpou dados públicos brasileiros entende.</p>',
    body_en: '<h2>The question</h2><p>"Where and when are phone robberies most likely to happen?" Public data from Piauí, 2024. The goal was to turn raw spreadsheets into insights that actually matter.</p><h3>What the data showed</h3><ul><li><strong>Peak hours:</strong> 7-9 PM accounts for ~20% of cases — leaving work with your phone out is risky</li><li><strong>Geography:</strong> 83.2% in Teresina. Santa Maria, Angelim, and Centro lead</li><li><strong>Profile:</strong> men (62.8%), mixed race (67.5%), 18-45 years (71.4%)</li><li><strong>Curious detail:</strong> female victims are younger (mode 19 years) than male (mode 28 years)</li></ul><p>The ETL pipeline was the hardest part — the raw data was in a state that only people who\'ve cleaned Brazilian public data can understand.</p>',
    stack: ['Python', 'Pandas', 'Jupyter', 'Matplotlib', 'ETL'],
    result_pt: 'Pipeline ETL completo + insights acionáveis pra segurança pública',
    result_en: 'Complete ETL pipeline + actionable insights for public safety',
    github_url: 'https://github.com/vini-haa/analise-roubos-piaui',
    category: 'dashboard',
    featured: false,
    most_viewed: false,
    order_index: 4,
    published: true,
  },
  {
    slug: 'monitoramento-ia-piaui',
    title_pt: 'O que a mídia do Piauí fala sobre IA?',
    title_en: 'What does Piauí\'s media say about AI?',
    summary_pt: 'Dashboard que coleta notícias sobre IA no Piauí em tempo real e analisa o sentimento. A mídia local é mais otimista do que eu esperava.',
    summary_en: 'Dashboard that collects news about AI in Piauí in real time and analyzes sentiment. Local media is more optimistic than I expected.',
    body_pt: '<h2>A ideia</h2><p>Queria saber como a mídia do Piauí cobre Inteligência Artificial. É alarmista? Otimista? Ignora o assunto? Em vez de ler 500 matérias, construí um dashboard que faz isso por mim.</p><h3>O que faz</h3><ul><li><strong>Coleta automática:</strong> puxa notícias do Google News via RSS em tempo real</li><li><strong>Processamento:</strong> limpa HTML, remove entidades, normaliza o texto</li><li><strong>Análise de sentimento:</strong> classifica cada notícia como positiva, negativa ou neutra</li><li><strong>Visualizações:</strong> gráfico de pizza, nuvem de palavras, tabela interativa pra explorar</li></ul><p>O resultado mais interessante: a cobertura local é surpreendentemente positiva. A maioria das matérias foca em oportunidades, não em ameaças.</p>',
    body_en: '<h2>The idea</h2><p>I wanted to know how Piauí\'s media covers Artificial Intelligence. Is it alarmist? Optimistic? Ignoring the topic? Instead of reading 500 articles, I built a dashboard that does it for me.</p><h3>What it does</h3><ul><li><strong>Automatic collection:</strong> pulls news from Google News via RSS in real time</li><li><strong>Processing:</strong> cleans HTML, removes entities, normalizes text</li><li><strong>Sentiment analysis:</strong> classifies each article as positive, negative, or neutral</li><li><strong>Visualizations:</strong> pie chart, word cloud, interactive table for exploration</li></ul><p>The most interesting finding: local coverage is surprisingly positive. Most articles focus on opportunities, not threats.</p>',
    stack: ['Python', 'Streamlit', 'Pandas', 'Plotly', 'NLP', 'RSS'],
    result_pt: 'Dashboard funcional com análise de sentimento em tempo real',
    result_en: 'Functional dashboard with real-time sentiment analysis',
    github_url: 'https://github.com/vini-haa/Monitoramento---IA-no-Piaui',
    category: 'dashboard',
    featured: true,
    most_viewed: false,
    order_index: 5,
    published: true,
  },
];

const skills = [
  // Análise (backend)
  { name: 'Python', category: 'backend', order_index: 1 },
  { name: 'Pandas', category: 'backend', order_index: 2 },
  { name: 'NumPy', category: 'backend', order_index: 3 },
  { name: 'Jupyter', category: 'backend', order_index: 4 },
  { name: 'Scikit-learn', category: 'backend', order_index: 5 },
  { name: 'XGBoost', category: 'backend', order_index: 6 },
  { name: 'SHAP', category: 'backend', order_index: 7 },
  // BI (frontend)
  { name: 'Power BI', category: 'frontend', order_index: 1 },
  { name: 'DAX', category: 'frontend', order_index: 2 },
  { name: 'Next.js', category: 'frontend', order_index: 3 },
  { name: 'React', category: 'frontend', order_index: 4 },
  { name: 'TypeScript', category: 'frontend', order_index: 5 },
  { name: 'Tailwind CSS', category: 'frontend', order_index: 6 },
  { name: 'Recharts', category: 'frontend', order_index: 7 },
  // SQL (database)
  { name: 'SQL Server (T-SQL)', category: 'database', order_index: 1 },
  { name: 'PostgreSQL', category: 'database', order_index: 2 },
  { name: 'Prisma ORM', category: 'database', order_index: 3 },
  { name: 'Redis', category: 'database', order_index: 4 },
  { name: 'Otimização de Queries', category: 'database', order_index: 5 },
  // Infra
  { name: 'Docker', category: 'infra', order_index: 1 },
  { name: 'AWS (S3, Redshift)', category: 'infra', order_index: 2 },
  { name: 'Git', category: 'infra', order_index: 3 },
  { name: 'APIs REST', category: 'infra', order_index: 4 },
  { name: 'Node.js', category: 'infra', order_index: 5 },
  // Automação
  { name: 'Selenium', category: 'automation', order_index: 1 },
  { name: 'ETL', category: 'automation', order_index: 2 },
  { name: 'Power Automate', category: 'automation', order_index: 3 },
  // IA
  { name: 'Agentes de IA', category: 'ai', order_index: 1 },
  { name: 'LLMs', category: 'ai', order_index: 2 },
  { name: 'Google Gemini API', category: 'ai', order_index: 3 },
  { name: 'Claude Code', category: 'ai', order_index: 4 },
];

const studies = [
  {
    slug: 'mecanismo-self-attention',
    title_pt: 'Implementando Self-Attention do zero — porque usar sem entender não é meu estilo',
    title_en: 'Implementing Self-Attention from scratch — because using without understanding isn\'t my style',
    body_pt: '<h2>Por que fiz isso?</h2><p>Todo mundo fala de Transformers, GPT, BERT. Mas quantas pessoas realmente entendem o que acontece por baixo do capô? Eu queria ser uma delas.</p><p>Self-attention é o mecanismo central dos Transformers. Em resumo: cada token em uma sequência "olha" pra todos os outros tokens e decide qual é mais relevante pro contexto atual. É isso que permite um LLM entender que "banco" em "sentei no banco" é diferente de "banco" em "fui ao banco sacar dinheiro".</p><h2>O que implementei</h2><p>Construí o mecanismo do zero em Python puro — sem PyTorch, sem TensorFlow, só NumPy. A ideia era entender cada multiplicação de matriz, cada softmax, cada passo do cálculo de Q, K e V.</p><p>O resultado? Agora quando leio um paper sobre atenção multi-head, eu sei exatamente o que está acontecendo. E isso muda completamente como eu penso sobre LLMs.</p>',
    body_en: '<h2>Why did I do this?</h2><p>Everyone talks about Transformers, GPT, BERT. But how many people actually understand what happens under the hood? I wanted to be one of them.</p><p>Self-attention is the core mechanism of Transformers. In short: each token in a sequence "looks" at every other token and decides which is most relevant to the current context. This is what allows an LLM to understand that "bank" in "I sat on the bank" is different from "bank" in "I went to the bank to withdraw money".</p><h2>What I implemented</h2><p>I built the mechanism from scratch in pure Python — no PyTorch, no TensorFlow, just NumPy. The goal was to understand every matrix multiplication, every softmax, every step of the Q, K, and V calculation.</p><p>The result? Now when I read a paper about multi-head attention, I know exactly what\'s happening. And that completely changes how I think about LLMs.</p>',
    tags: ['python', 'machine-learning', 'transformers', 'deep-learning'],
    published: true,
  },
];

const settings = [
  {
    key: 'now_content_pt',
    value: `<h3>Construindo meu portfólio</h3>
<p>Esse site que você está vendo agora. Next.js, TypeScript, Supabase, tema de jornal. Estou polindo os textos e adicionando projetos — porque portfólio de dev sem projetos é tipo restaurante sem cardápio.</p>

<h3>Trabalhando como dev full stack na FADEX</h3>
<p>Aplicações internas com Next.js, SQL Server e Prisma ORM. O dia a dia envolve bastante code review, decisões de arquitetura e garantir que o Docker não quebre em produção.</p>

<h3>Estudando</h3>
<p>Engenharia de Software no iCEV (reta final). Nos horários livres, Boot.dev — acabei de terminar o curso de gerenciamento de memória em C. Próximo na fila: redes e HTTP.</p>

<h3>Fora do código</h3>
<p>Tentando manter uma rotina de exercício (com resultados variáveis). Consumindo mais café do que o recomendado por qualquer profissional de saúde.</p>`,
  },
  {
    key: 'now_content_en',
    value: `<h3>Building my portfolio</h3>
<p>This website you're looking at right now. Next.js, TypeScript, Supabase, newspaper theme. I'm polishing the copy and adding projects — because a dev portfolio without projects is like a restaurant without a menu.</p>

<h3>Working as a full stack dev at FADEX</h3>
<p>Internal apps with Next.js, SQL Server, and Prisma ORM. Day-to-day involves a lot of code review, architecture decisions, and making sure Docker doesn't break in production.</p>

<h3>Studying</h3>
<p>Software Engineering at iCEV (final stretch). In my spare time, Boot.dev — just finished the memory management in C course. Next up: networking and HTTP.</p>

<h3>Outside of code</h3>
<p>Trying to maintain an exercise routine (with mixed results). Consuming more coffee than any health professional would recommend.</p>`,
  },
  {
    key: 'now_updated_at',
    value: 'Março 2026',
  },
  {
    key: 'availability_status',
    value: 'available',
  },
  {
    key: 'response_time',
    value: '< 24h',
  },
];

async function seed() {
  const { error: pErr } = await supabase.from('projects').upsert(projects, { onConflict: 'slug' });
  console.log('Projects:', pErr ? pErr.message : 'OK (' + projects.length + ' upserted)');

  // Limpa skills existentes antes de inserir as novas
  const { error: delErr } = await supabase.from('skills').delete().neq('name', '');
  console.log('Skills delete:', delErr ? delErr.message : 'OK (cleaned)');
  const { error: sErr } = await supabase.from('skills').insert(skills);
  console.log('Skills insert:', sErr ? sErr.message : 'OK (' + skills.length + ' inserted)');

  const { error: stErr } = await supabase.from('studies').upsert(studies, { onConflict: 'slug' });
  console.log('Studies:', stErr ? stErr.message : 'OK (' + studies.length + ' upserted)');

  for (const s of settings) {
    const { error } = await supabase.from('settings').upsert(s, { onConflict: 'key' });
    console.log(`Setting "${s.key}":`, error ? error.message : 'OK');
  }
}

seed();
