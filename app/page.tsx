import {
  AnnouncementBar,
  CollectionsSection,
  FAQSection,
  FinalCTASection,
  HeroSection,
  MoreFeaturesSection,
  PlatformOverviewSection,
  PreFooterCardsSection,
  RelatedContentSection,
  SequencesSection,
  SocialProofSection,
  SiteFooter,
  SiteHeader,
  SourcingWorkbenchSection,
} from "@/components/marketing";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <AnnouncementBar />
      <SiteHeader />
      <HeroSection />
      <PlatformOverviewSection />
      <SocialProofSection />
      <SourcingWorkbenchSection />
      <MoreFeaturesSection />
      <CollectionsSection />
      <SequencesSection />
      <FAQSection />
      <RelatedContentSection />
      <FinalCTASection />
      <PreFooterCardsSection />
      <SiteFooter />
    </main>
  );
}
