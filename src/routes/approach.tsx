import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { ApproachHero } from "@/components/approach/ApproachHero";
import { ChapterParadox } from "@/components/approach/ChapterParadox";
import { ChapterQuestion } from "@/components/approach/ChapterQuestion";
import { ChapterChoice } from "@/components/approach/ChapterChoice";
import { ChapterMethod } from "@/components/approach/ChapterMethod";
import { ChapterExperiment } from "@/components/approach/ChapterExperiment";
import { ChapterPractice } from "@/components/approach/ChapterPractice";
import { ApproachFooter } from "@/components/approach/ApproachFooter";
import { SITE } from "@/lib/site-config";

const TITLE = `The Approach — ${SITE.name}`;
const DESCRIPTION =
  "An editorial portfolio of thought: substance and perception, diagnostic reasoning, the Presence Method, and how OffTempo conducts the Digital Presence Review.";

export const Route = createFileRoute("/approach")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "article" },
      { property: "og:url", content: "/approach" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/approach" }],
  }),
  component: Approach,
});

function Approach() {
  return (
    <div className="ap">
      <Header />
      <main>
        <ApproachHero />
        <ChapterParadox />
        <ChapterQuestion />
        <ChapterChoice />
        <ChapterMethod />
        <ChapterExperiment />
        <ChapterPractice />
      </main>
      <ApproachFooter />
    </div>
  );
}
