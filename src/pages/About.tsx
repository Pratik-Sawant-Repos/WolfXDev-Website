import { HeroAbout } from '../components/About/HeroAbout';
import { StorySection } from '../components/About/StorySection';
import { JourneyTimeline } from '../components/About/JourneyTimeline';
import { MissionVisionCards } from '../components/About/MissionVisionCards';
import { TeamSection } from '../components/About/TeamSection';
import { ExpertiseBento } from '../components/About/ExpertiseBento';
import { IndustriesMasonry } from '../components/About/IndustriesMasonry';
import { ImpactKPIs } from '../components/About/ImpactKPIs';
import { WhyChooseUs } from '../components/About/WhyChooseUs';
import { CoreValuesCircle } from '../components/About/CoreValuesCircle';
import { DevPhilosophy } from '../components/About/DevPhilosophy';
import { TechCloud } from '../components/About/TechCloud';
import { FinalCTA } from '../components/About/FinalCTA';

export default function About() {
  return (
    <main style={{ overflowX: 'hidden' }}>
      <HeroAbout />
      <StorySection />
      <JourneyTimeline />
      <MissionVisionCards />
      <TeamSection />
      <ExpertiseBento />
      <IndustriesMasonry />
      <ImpactKPIs />
      <WhyChooseUs />
      <CoreValuesCircle />
      <DevPhilosophy />
      <TechCloud />
      <FinalCTA />
    </main>
  );
}
