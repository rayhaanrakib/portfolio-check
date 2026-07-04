import {
  getProfile,
  getSkills,
  getEducation,
  getCertifications,
  getProjects,
  getJourney,
  getContact,
} from "@/lib/api";
import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { StatementMarquee } from "@/components/sections/StatementMarquee";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { Journey } from "@/components/sections/Journey";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default async function HomePage() {
  const [profile, skills, education, certifications, projects, journey, contact] =
    await Promise.all([
      getProfile(),
      getSkills(),
      getEducation(),
      getCertifications(),
      getProjects(),
      getJourney(),
      getContact(),
    ]);

  return (
    <>
      <Navbar
        name={profile.name}
        githubUrl={profile.githubUrl}
        linkedInUrl={profile.linkedInUrl}
      />
      <main id="main">
        <Hero profile={profile} />
        <StatementMarquee />
        <About profile={profile} />
        <Skills categories={skills.categories} />
        <Education education={education} certifications={certifications} />
        <Journey events={journey} />
        <Projects projects={projects} />
        <Contact contact={contact} />
      </main>
      <Footer profile={profile} />
    </>
  );
}
