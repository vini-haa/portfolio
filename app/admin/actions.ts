'use server';

import { revalidatePath } from 'next/cache';
import { isSupabaseConfigured } from '@/lib/supabase/helpers';

async function getSupabase() {
  const { createClient } = await import('@/lib/supabase/server');
  return createClient();
}

function sb() {
  return getSupabase() as any;
}

// ── Projects ────────────────────────────────────────────

export async function toggleProjectField(
  id: string,
  field: 'published' | 'featured' | 'most_viewed',
  value: boolean
) {
  if (!isSupabaseConfigured) return;
  const supabase = await sb();
  await supabase
    .from('projects')
    .update({ [field]: value })
    .eq('id', id);
  revalidatePath('/admin/projects');
}

export async function saveProject(formData: FormData) {
  if (!isSupabaseConfigured) return { error: 'Supabase not configured' };
  const supabase = await sb();

  const id = formData.get('id') as string | null;
  const stackRaw = formData.get('stack') as string;

  const data = {
    slug: formData.get('slug') as string,
    title_pt: formData.get('title_pt') as string,
    title_en: formData.get('title_en') as string,
    summary_pt: (formData.get('summary_pt') as string) || null,
    summary_en: (formData.get('summary_en') as string) || null,
    body_pt: (formData.get('body_pt') as string) || null,
    body_en: (formData.get('body_en') as string) || null,
    stack: stackRaw
      ? stackRaw.split(',').map((s: string) => s.trim()).filter(Boolean)
      : null,
    result_pt: (formData.get('result_pt') as string) || null,
    result_en: (formData.get('result_en') as string) || null,
    category: (formData.get('category') as string) || null,
    demo_url: (formData.get('demo_url') as string) || null,
    github_url: (formData.get('github_url') as string) || null,
    screenshot: (formData.get('screenshot_url') as string) || null,
    featured: formData.get('featured') === 'on',
    most_viewed: formData.get('most_viewed') === 'on',
    published: formData.get('published') === 'on',
    order_index: parseInt(formData.get('order_index') as string) || 0,
  };

  if (id) {
    const { error } = await supabase
      .from('projects')
      .update(data)
      .eq('id', id);
    if (error) return { error: error.message };
  } else {
    const { error } = await supabase.from('projects').insert(data);
    if (error) return { error: error.message };
  }

  revalidatePath('/admin/projects');
  revalidatePath('/');
  return { error: null };
}

export async function deleteProject(id: string) {
  if (!isSupabaseConfigured) return;
  const supabase = await sb();
  await supabase.from('projects').delete().eq('id', id);
  revalidatePath('/admin/projects');
}

export async function uploadScreenshot(formData: FormData) {
  if (!isSupabaseConfigured) return { url: null, error: 'Supabase not configured' };
  const supabase = await sb();

  const file = formData.get('file') as File;
  if (!file || file.size === 0) return { url: null, error: 'No file' };

  const ext = file.name.split('.').pop();
  const fileName = `${Date.now()}.${ext}`;

  const { error } = await supabase.storage
    .from('project-screenshots')
    .upload(fileName, file);

  if (error) return { url: null, error: error.message };

  const { data: { publicUrl } } = supabase.storage
    .from('project-screenshots')
    .getPublicUrl(fileName);

  return { url: publicUrl, error: null };
}

// ── Studies ─────────────────────────────────────────────

export async function saveStudy(formData: FormData) {
  if (!isSupabaseConfigured) return { error: 'Supabase not configured' };
  const supabase = await sb();

  const id = formData.get('id') as string | null;
  const tagsRaw = formData.get('tags') as string;

  const data = {
    slug: formData.get('slug') as string,
    title_pt: formData.get('title_pt') as string,
    title_en: formData.get('title_en') as string,
    body_pt: (formData.get('body_pt') as string) || null,
    body_en: (formData.get('body_en') as string) || null,
    tags: tagsRaw
      ? tagsRaw.split(',').map((s: string) => s.trim()).filter(Boolean)
      : null,
    published: formData.get('published') === 'on',
  };

  if (id) {
    const { error } = await supabase
      .from('studies')
      .update(data)
      .eq('id', id);
    if (error) return { error: error.message };
  } else {
    const { error } = await supabase.from('studies').insert(data);
    if (error) return { error: error.message };
  }

  revalidatePath('/admin/studies');
  return { error: null };
}

export async function deleteStudy(id: string) {
  if (!isSupabaseConfigured) return;
  const supabase = await sb();
  await supabase.from('studies').delete().eq('id', id);
  revalidatePath('/admin/studies');
}

// ── Messages ────────────────────────────────────────────

export async function markMessageRead(id: string) {
  if (!isSupabaseConfigured) return;
  const supabase = await sb();
  await supabase
    .from('contact_messages')
    .update({ read: true })
    .eq('id', id);
  revalidatePath('/admin/messages');
}

export async function deleteMessage(id: string) {
  if (!isSupabaseConfigured) return;
  const supabase = await sb();
  await supabase.from('contact_messages').delete().eq('id', id);
  revalidatePath('/admin/messages');
}

// ── Settings ────────────────────────────────────────────

export async function saveSettings(formData: FormData) {
  if (!isSupabaseConfigured) return { error: 'Supabase not configured' };
  const supabase = await sb();

  const keys = [
    'availability_status',
    'availability_label_pt',
    'availability_label_en',
    'response_time',
    'now_content_pt',
    'now_content_en',
  ];

  for (const key of keys) {
    const value = (formData.get(key) as string) ?? '';
    await supabase
      .from('settings')
      .upsert({ key, value }, { onConflict: 'key' });
  }

  revalidatePath('/admin/settings');
  revalidatePath('/');
  return { error: null };
}
