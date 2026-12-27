import { StructuredData } from "@/components/structured-data";
import { pageStructuredData } from "@/content/structured-data";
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
    <StructuredData data={pageStructuredData("/")!} />
    <Header />
    <main id="main">
      <HeroSection />
      <ActivityStats />
      <ProgramSection />
      <div className="wrap home-link-pair home-proof-pair">
        <AuthorSection />
        <PublishedSection />
      </div>
      <ReviewSection />
      <BookclubSection />
      <ResourcesSection />
      <div className="wrap home-link-pair">
        <BlogSection />
        <ReadingSection />
      </div>
      <FAQSection />
      <ClosingSection />
    </main>
    <Footer />
    <MobileActions />
  </div>;
}

