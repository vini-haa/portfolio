import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/sections/hero";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { Skills } from "@/components/sections/skills";
import { Cta } from "@/components/sections/cta";
import {
  getSetting,
  getFeaturedProjects,
  getSkills,
} from "@/lib/supabase/helpers";

export default async function HomePage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  setRequestLocale(locale);

  const [availability, projects, skills] = await Promise.all([
    getSetting("availability_status").then((v) => v ?? "available"),
    getFeaturedProjects(),
    getSkills(),
  ]);

  return (
    <>
      <Hero availabilityStatus={availability} />
      {projects.length > 0 && <FeaturedProjects projects={projects} />}
      {skills.length > 0 && <Skills skills={skills} />}
      <Cta />
    </>
  );
}
