import type { Metadata } from "next";
import AuroraBackground from "./AuroraBackground";
import Projects from "./Projects";

export function archiveMetadata(locale: "zh" | "en"): Metadata {
  const title = locale === "en" ? "Projects · Yong Jie Ern" : "專案總覽 · Yong Jie Ern";
  const description = locale === "en"
    ? "Explore Yong Jie Ern’s web projects, including 3D Models in Website."
    : "瀏覽 Yong Jie Ern 的網頁專案，包括 3D Models in Website。";
  const languages = { en: "/en/projects", "zh-TW": "/projects" };
  const canonical = languages[locale === "en" ? "en" : "zh-TW"];

  return {
    title,
    description,
    alternates: { canonical, languages },
    openGraph: { title, description, url: canonical, images: ["/media/logopic.png"] },
    twitter: { card: "summary_large_image", title, description, images: ["/media/logopic.png"] },
  };
}

export default function ProjectArchive({ locale }: { locale: "zh" | "en" }) {
  return (
    <>
      <AuroraBackground />
      <main lang={locale === "en" ? "en" : "zh-TW"} className="relative z-10">
        <Projects locale={locale} archive />
      </main>
    </>
  );
}
