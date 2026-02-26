import { Header, Footer } from "@/components/layout";
import {
  HeroSection,
  PhilosophySection,
  StaticPortfolioSection,
  VideoPortfolioSection,
  TestimonialsSection,
  ServicesSection,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <PhilosophySection />
        <StaticPortfolioSection />
        <VideoPortfolioSection />
        <TestimonialsSection />
        <ServicesSection />
      </main>
      <Footer />
    </>
  );
}
