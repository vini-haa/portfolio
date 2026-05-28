import type { Database } from "./types";
import {
  stubProjects,
  stubSkills,
  stubStudies,
  stubSettings,
} from "./stub-data";

export type Project = Database["public"]["Tables"]["projects"]["Row"];
export type Study = Database["public"]["Tables"]["studies"]["Row"];
export type Skill = Database["public"]["Tables"]["skills"]["Row"];
export type Setting = Database["public"]["Tables"]["settings"]["Row"];

export const isSupabaseConfigured =
  !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
  !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

async function getSupabase() {
  const { createClient } = await import("./server");
  return createClient();
}

export async function getSetting(key: string): Promise<string | null> {
  if (!isSupabaseConfigured) return stubSettings[key] ?? null;
  try {
    const supabase = await getSupabase();
    const { data } = await supabase
      .from("settings")
      .select("value")
      .eq("key", key)
      .single();
    return (data as { value: string } | null)?.value ?? null;
  } catch {
    return stubSettings[key] ?? null;
  }
}

export async function getProjects(category?: string): Promise<Project[]> {
  if (!isSupabaseConfigured) {
    return category
      ? stubProjects.filter((p) => p.category === category)
      : stubProjects;
  }
  try {
    const supabase = await getSupabase();
    let query = supabase
      .from("projects")
      .select("*")
      .eq("published", true)
      .order("order_index", { ascending: true });
    if (category) {
      query = query.eq("category", category);
    }
    const { data } = await query;
    const rows = (data as Project[] | null) ?? [];
    if (rows.length === 0) {
      return category
        ? stubProjects.filter((p) => p.category === category)
        : stubProjects;
    }
    return rows;
  } catch {
    return category
      ? stubProjects.filter((p) => p.category === category)
      : stubProjects;
  }
}

export async function getFeaturedProjects(): Promise<Project[]> {
  const stubFeatured = stubProjects.filter((p) => p.featured).slice(0, 3);
  if (!isSupabaseConfigured) return stubFeatured;
  try {
    const supabase = await getSupabase();
    const { data } = await supabase
      .from("projects")
      .select("*")
      .eq("featured", true)
      .eq("published", true)
      .order("order_index", { ascending: true })
      .limit(3);
    const rows = (data as Project[] | null) ?? [];
    return rows.length > 0 ? rows : stubFeatured;
  } catch {
    return stubFeatured;
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const stubMatch = stubProjects.find((p) => p.slug === slug) ?? null;
  if (!isSupabaseConfigured) return stubMatch;
  try {
    const supabase = await getSupabase();
    const { data } = await supabase
      .from("projects")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .single();
    return (data as Project | null) ?? stubMatch;
  } catch {
    return stubMatch;
  }
}

export async function getNextProject(
  currentOrderIndex: number,
): Promise<Project | null> {
  const stubNext =
    stubProjects.find((p) => p.order_index > currentOrderIndex) ?? null;
  if (!isSupabaseConfigured) return stubNext;
  try {
    const supabase = await getSupabase();
    const { data } = await supabase
      .from("projects")
      .select("*")
      .eq("published", true)
      .gt("order_index", currentOrderIndex)
      .order("order_index", { ascending: true })
      .limit(1)
      .single();
    return (data as Project | null) ?? stubNext;
  } catch {
    return stubNext;
  }
}

export async function getStudies(): Promise<Study[]> {
  if (!isSupabaseConfigured) return stubStudies;
  try {
    const supabase = await getSupabase();
    const { data } = await supabase
      .from("studies")
      .select("*")
      .eq("published", true)
      .order("created_at", { ascending: false });
    const rows = (data as Study[] | null) ?? [];
    return rows.length > 0 ? rows : stubStudies;
  } catch {
    return stubStudies;
  }
}

export async function getStudyBySlug(slug: string): Promise<Study | null> {
  const stubMatch = stubStudies.find((s) => s.slug === slug) ?? null;
  if (!isSupabaseConfigured) return stubMatch;
  try {
    const supabase = await getSupabase();
    const { data } = await supabase
      .from("studies")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .single();
    return (data as Study | null) ?? stubMatch;
  } catch {
    return stubMatch;
  }
}

export async function getSkills(): Promise<Skill[]> {
  if (!isSupabaseConfigured) return stubSkills;
  try {
    const supabase = await getSupabase();
    const { data } = await supabase
      .from("skills")
      .select("*")
      .eq("visible", true)
      .order("order_index", { ascending: true });
    const rows = (data as Skill[] | null) ?? [];
    return rows.length > 0 ? rows : stubSkills;
  } catch {
    return stubSkills;
  }
}

export function estimateReadingTime(text: string | null): number {
  if (!text) return 1;
  const words = text.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}
