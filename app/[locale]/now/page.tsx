import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { getSetting } from "@/lib/supabase/helpers";
import type { Metadata } from "next";

export async function generateMetadata({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "now" });
  return { title: t("title") };
}

export default async function NowPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "now" });

  const contentKey = locale === "pt" ? "now_content_pt" : "now_content_en";
  const content = await getSetting(contentKey);
  const updatedAt = await getSetting("now_updated_at");
  const hasContent = content && content.trim().length > 0;

  return (
    <section className="py-16 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-display font-bold mb-2">
          {t("title")}
        </h1>
        <p className="text-text-secondary mb-1">{t("description")}</p>
        {updatedAt && (
          <p className="text-xs text-text-muted mb-8">
            {t("updated")}: {updatedAt}
          </p>
        )}

        <div className="border-l-2 border-accent pl-6 py-2">
          {hasContent ? (
            <div
              className="prose prose-invert prose-sm max-w-none
                prose-p:text-text-secondary prose-p:leading-relaxed
                prose-a:text-accent prose-strong:text-text-primary"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          ) : (
            <p className="text-text-muted italic">{t("fallback")}</p>
          )}
        </div>
      </div>
    </section>
  );
}
