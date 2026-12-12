import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import {
  ActivityStats, AuthorSection, BlogSection, BookclubSection, ClosingSection, FAQSection,
  HeroSection, MobileActions, ProgramSection, PublishedSection,
  ReadingSection, ResourcesSection, ReviewSection,
} from "@/components/home-sections";

import "./home.css";

export default function Home() {
  return <div className="home-page">
    <Header />
    <main id="main">
      <HeroSection />
      <ActivityStats />
      <AuthorSection />
      <ProgramSection />
      <PublishedSection />
      <ReviewSection />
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

