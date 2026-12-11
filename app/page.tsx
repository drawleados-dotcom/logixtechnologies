import { AnnouncementBar } from "@/components/landing/AnnouncementBar";
import { CollegesBand } from "@/components/landing/CollegesBand";
import { Faq } from "@/components/landing/Faq";
import { FinalCta } from "@/components/landing/FinalCta";
import { Footer } from "@/components/landing/Footer";
import { Hero } from "@/components/landing/Hero";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { LatestJobs } from "@/components/landing/LatestJobs";
import { Nav } from "@/components/landing/Nav";
import { OpportunityStrip } from "@/components/landing/OpportunityStrip";
import { ProjectsTraining } from "@/components/landing/ProjectsTraining";
import { RoleTabs } from "@/components/landing/RoleTabs";
import { Trust } from "@/components/landing/Trust";
import { WhyBento } from "@/components/landing/WhyBento";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-navy px-4 py-2 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <Nav />
      <main id="main">
        <Hero />
        <OpportunityStrip />
        <RoleTabs />
        <HowItWorks />
        <WhyBento />
        <LatestJobs />
        <ProjectsTraining />
        <CollegesBand />
        <Trust />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
