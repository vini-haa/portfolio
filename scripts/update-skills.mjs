import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://rxrlkeduivuqfutatwbf.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ4cmxrZWR1aXZ1cWZ1dGF0d2JmIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NDU0MzMwMiwiZXhwIjoyMDkwMTE5MzAyfQ.sxzne6REJ8MyfvRAs1mfB0cVCbC3goxsb92XGEBS4oM'
);

const newSkills = [
  // frontend (BI category) — add web dashboard tools
  { name: 'Next.js', category: 'frontend', order_index: 5 },
  { name: 'TypeScript', category: 'frontend', order_index: 6 },
  { name: 'Recharts', category: 'frontend', order_index: 7 },
  { name: 'TanStack Table', category: 'frontend', order_index: 8 },
  // database — add more
  { name: 'Prisma ORM', category: 'database', order_index: 5 },
  { name: 'Redis', category: 'database', order_index: 6 },
  // automation — add Selenium
  { name: 'Selenium', category: 'automation', order_index: 5 },
];

async function run() {
  const { error } = await supabase.from('skills').insert(newSkills);
  console.log('New skills:', error ? error.message : `OK (${newSkills.length} inserted)`);
}

run();
