import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  'https://rxrlkeduivuqfutatwbf.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJ4cmxrZWR1aXZ1cWZ1dGF0d2JmIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NDU0MzMwMiwiZXhwIjoyMDkwMTE5MzAyfQ.sxzne6REJ8MyfvRAs1mfB0cVCbC3goxsb92XGEBS4oM'
);

async function run() {
  // Add missing skills from CV
  const newSkills = [
    { name: 'Testes A/B', category: 'backend', order_index: 8 },
    { name: 'Segmentacoes', category: 'backend', order_index: 9 },
    { name: 'Modelagem Dimensional', category: 'database', order_index: 7 },
  ];

  const { error } = await supabase.from('skills').insert(newSkills);
  console.log('New skills:', error ? error.message : `OK (${newSkills.length})`);
}

run();
