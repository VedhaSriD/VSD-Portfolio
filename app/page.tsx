import Navbar from '@/app/components/layout/Navbar';
import Footer from '@/app/components/layout/Footer';
import Hero from '@/app/components/sections/Hero';
import DomainNavigator from '@/app/components/sections/DomainNavigator';
import FeaturedSystems from '@/app/components/sections/FeaturedSystems';
import ProjectUniverse from '@/app/components/sections/ProjectUniverse';
import SkillAnalytics from '@/app/components/sections/SkillAnalytics';
import Timeline from '@/app/components/sections/Timeline';
import About from '@/app/components/sections/About';
import Contact from '@/app/components/sections/Contact';
import VedhaAssistant from '@/app/components/assistant/VedhaAssistant';

// Certificates section is now merged inside About.tsx
// Do NOT import Certificates separately — it caused duplicate sections

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <DomainNavigator />
        <FeaturedSystems />
        <ProjectUniverse />
        <SkillAnalytics />
        <Timeline />
        <About />
        <Contact />
      </main>
      <Footer />
      <VedhaAssistant />
    </>
  );
}