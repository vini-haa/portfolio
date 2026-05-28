import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://rxrlkeduivuqfutatwbf.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ4cmxrZWR1aXZ1cWZ1dGF0d2JmIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NDU0MzMwMiwiZXhwIjoyMDkwMTE5MzAyfQ.sxzne6REJ8MyfvRAs1mfB0cVCbC3goxsb92XGEBS4oM'
);

async function run() {
  // 1. Add ResearchGate article as study
  const { error: stErr } = await supabase.from('studies').insert({
    slug: 'sentinel-2-multispectral-agriculture',
    title_pt: 'Plataforma Web Open-Source para Analise Multiespectral Sentinel-2 na Agricultura Familiar',
    title_en: 'An Open-Source Web Platform for Sentinel-2 Multispectral Analysis in Smallholder Agriculture',
    body_pt: '<h2>Artigo Publicado</h2><p>Este artigo apresenta o design, implementacao e validacao de uma plataforma web open-source para analise multiespectral de imagens do satelite Sentinel-2, com foco na agricultura familiar.</p><p>A plataforma permite que pequenos produtores acessem indices de vegetacao (NDVI, EVI, entre outros) de forma simples, sem necessidade de conhecimento tecnico em sensoriamento remoto ou GIS.</p><h3>Contribuicoes</h3><ul><li>Arquitetura web acessivel para usuarios nao-tecnicos</li><li>Processamento de imagens Sentinel-2 com indices multiespectrais</li><li>Validacao com dados reais de producao agricola</li><li>Foco em agricultura familiar e sustentabilidade</li></ul><p><a href="https://www.researchgate.net/publication/397355753_An_Open-Source_Web_Platform_for_Sentinel-2_Multispectral_Analysis_in_Smallholder_Agriculture_Design_Implementation_and_Validation" target="_blank" rel="noopener noreferrer">Ler artigo completo no ResearchGate &rarr;</a></p>',
    body_en: '<h2>Published Article</h2><p>This article presents the design, implementation, and validation of an open-source web platform for multispectral analysis of Sentinel-2 satellite images, focused on smallholder agriculture.</p><p>The platform allows small farmers to access vegetation indices (NDVI, EVI, among others) in a simple way, without needing technical knowledge in remote sensing or GIS.</p><h3>Contributions</h3><ul><li>Accessible web architecture for non-technical users</li><li>Sentinel-2 image processing with multispectral indices</li><li>Validation with real agricultural production data</li><li>Focus on smallholder agriculture and sustainability</li></ul><p><a href="https://www.researchgate.net/publication/397355753_An_Open-Source_Web_Platform_for_Sentinel-2_Multispectral_Analysis_in_Smallholder_Agriculture_Design_Implementation_and_Validation" target="_blank" rel="noopener noreferrer">Read full article on ResearchGate &rarr;</a></p>',
    tags: ['research', 'remote-sensing', 'sentinel-2', 'agriculture', 'open-source', 'gis'],
    published: true,
  });
  console.log('Study insert:', stErr ? stErr.message : 'OK');

  // 2. Change most_viewed: Carbon.Agro -> false, AI Agent -> true
  const { error: e1 } = await supabase
    .from('projects')
    .update({ most_viewed: false })
    .eq('slug', 'carbon-agro-exchange');
  console.log('Carbon.Agro most_viewed=false:', e1 ? e1.message : 'OK');

  const { error: e2 } = await supabase
    .from('projects')
    .update({ most_viewed: true })
    .eq('slug', 'ai-agent-gemini');
  console.log('AI Agent most_viewed=true:', e2 ? e2.message : 'OK');
}

run();
