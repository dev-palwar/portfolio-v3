import { Hero, Profile, ProjectGrid, Experience } from "@/components/portfolio";
import { RecentWriting } from "@/components/portfolio/recent-writing";
import { portfolioData } from "@/data/portfolio-data";
import { experience as experienceData } from "@/data/experience";
import { writings as writingsData } from "@/data/writings";
import { projects as projectsData } from "@/data/projects";
import { withReadingTimes } from "@/lib/writings";

export default async function Home() {
  const { name, tagline, bio, bannerText, socials } = portfolioData;
  const recentWritings = await withReadingTimes(
    writingsData.toReversed().slice(0, 3)
  );

  return (
    <main className="space-y-14 sm:space-y-20">
      <Hero bannerText={bannerText} />
      <Profile
        name={name}
        tagline={tagline}
        bio={bio}
        bannerText={bannerText}
        socials={socials}
      />
      <Experience experiences={experienceData} title="Experience" />
      <ProjectGrid projects={projectsData} title="Featured Work" />
      <RecentWriting
        writings={recentWritings}
        totalCount={writingsData.length}
        title="Recent Writings"
      />
    </main>
  );
}
