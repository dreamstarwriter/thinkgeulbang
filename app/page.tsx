import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import {
  AuthorSection, BlogSection, BookclubSection, ClosingSection, EmpathySection, FAQSection,
  HeroSection, MobileActions, PhilosophySection, ProgramSection, PublishedSection,
  ReadingSection, ResourcesSection, ReviewSection, RoadmapSection,
} from "@/components/home-sections";

export default function Home() {
  return <div className="home-page">
    <Header />
    <main id="main">
      <HeroSection />
      <EmpathySection />
      <PhilosophySection />
      <ProgramSection />
      <RoadmapSection />
      <PublishedSection />
      <ReviewSection />
      <AuthorSection />
      <BookclubSection />
      <ResourcesSection />
      <ReadingSection />
      <BlogSection />
      <FAQSection />
      <ClosingSection />
    </main>
    <Footer />
    <MobileActions />
  </div>;
}

