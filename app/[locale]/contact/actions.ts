'use server';

import { isSupabaseConfigured } from '@/lib/supabase/helpers';

interface ContactFormState {
  success: boolean;
  error: string | null;
}

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const message = formData.get('message') as string;

  if (!name || !email || !message) {
    return { success: false, error: 'All fields are required.' };
  }

  // Save to Supabase
  if (isSupabaseConfigured) {
    try {
      const { createClient } = await import('@/lib/supabase/server');
      const supabase = createClient();
      const { error } = await (supabase.from('contact_messages') as any).insert({
        name,
        email,
        message,
      });
      if (error) throw error;
    } catch {
      return { success: false, error: 'Failed to save message.' };
    }
  }

  // Send email via Resend
  if (process.env.RESEND_API_KEY && process.env.CONTACT_EMAIL) {
    try {
      const { Resend } = await import('resend');
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: 'Portfolio <onboarding@resend.dev>',
        to: process.env.CONTACT_EMAIL,
        subject: `Nova mensagem de ${name}`,
        text: `Nome: ${name}\nEmail: ${email}\n\nMensagem:\n${message}`,
      });
    } catch {
      // Email send failed but message was saved — still return success
    }
  }

  return { success: true, error: null };
}
