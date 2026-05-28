export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      projects: {
        Row: {
          id: string;
          slug: string;
          title_pt: string;
          title_en: string;
          summary_pt: string | null;
          summary_en: string | null;
          body_pt: string | null;
          body_en: string | null;
          stack: string[] | null;
          result_pt: string | null;
          result_en: string | null;
          screenshot: string | null;
          demo_url: string | null;
          github_url: string | null;
          category: 'dashboard' | 'automation' | 'saas' | 'study' | 'tool' | 'ai' | null;
          featured: boolean;
          most_viewed: boolean;
          order_index: number;
          published: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title_pt: string;
          title_en: string;
          summary_pt?: string | null;
          summary_en?: string | null;
          body_pt?: string | null;
          body_en?: string | null;
          stack?: string[] | null;
          result_pt?: string | null;
          result_en?: string | null;
          screenshot?: string | null;
          demo_url?: string | null;
          github_url?: string | null;
          category?: 'dashboard' | 'automation' | 'saas' | 'study' | 'tool' | 'ai' | null;
          featured?: boolean;
          most_viewed?: boolean;
          order_index?: number;
          published?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          title_pt?: string;
          title_en?: string;
          summary_pt?: string | null;
          summary_en?: string | null;
          body_pt?: string | null;
          body_en?: string | null;
          stack?: string[] | null;
          result_pt?: string | null;
          result_en?: string | null;
          screenshot?: string | null;
          demo_url?: string | null;
          github_url?: string | null;
          category?: 'dashboard' | 'automation' | 'saas' | 'study' | 'tool' | 'ai' | null;
          featured?: boolean;
          most_viewed?: boolean;
          order_index?: number;
          published?: boolean;
          created_at?: string;
        };
      };
      studies: {
        Row: {
          id: string;
          slug: string;
          title_pt: string;
          title_en: string;
          body_pt: string | null;
          body_en: string | null;
          tags: string[] | null;
          published: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title_pt: string;
          title_en: string;
          body_pt?: string | null;
          body_en?: string | null;
          tags?: string[] | null;
          published?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          title_pt?: string;
          title_en?: string;
          body_pt?: string | null;
          body_en?: string | null;
          tags?: string[] | null;
          published?: boolean;
          created_at?: string;
        };
      };
      skills: {
        Row: {
          id: string;
          name: string;
          category: 'backend' | 'frontend' | 'database' | 'infra' | 'automation' | 'ai' | null;
          visible: boolean;
          order_index: number;
        };
        Insert: {
          id?: string;
          name: string;
          category?: 'backend' | 'frontend' | 'database' | 'infra' | 'automation' | 'ai' | null;
          visible?: boolean;
          order_index?: number;
        };
        Update: {
          id?: string;
          name?: string;
          category?: 'backend' | 'frontend' | 'database' | 'infra' | 'automation' | 'ai' | null;
          visible?: boolean;
          order_index?: number;
        };
      };
      contact_messages: {
        Row: {
          id: string;
          name: string;
          email: string;
          message: string;
          read: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          email: string;
          message: string;
          read?: boolean;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          email?: string;
          message?: string;
          read?: boolean;
          created_at?: string;
        };
      };
      settings: {
        Row: {
          key: string;
          value: string;
        };
        Insert: {
          key: string;
          value: string;
        };
        Update: {
          key?: string;
          value?: string;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
  };
}
