import type { Metadata } from "next";
import { profile } from "@/data/profile";
import { PageHead } from "@/components/ui/PageHead";
import { ExperienceTimeline } from "@/components/ui/ExperienceTimeline";
import { EducationRecognition } from "@/components/ui/EducationRecognition";

const description = "Experience and education of Akshat Gupta: software developer intern at Orange Taxi, B.E. at BMS College of Engineering.";

export const metadata: Metadata = {
  title: "Experience",
  description,
  alternates: { canonical: "/experience" },
  openGraph: { title: "Experience of Akshat Gupta", description, url: "/experience" },
};

export default function ExperiencePage() {
  return (
    <>
      <PageHead cmd="experience" title="Experience">
        <p>Where I have worked, what I am studying and what I have been recognised for.</p>
        {profile.resumeUrl && (
          <a href={profile.resumeUrl} download className="btn-primary mt-5">
            Download resume
          </a>
        )}
      </PageHead>
      <ExperienceTimeline />
      <EducationRecognition />
    </>
  );
}
