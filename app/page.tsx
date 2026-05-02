import Hero from "@/components/Hero";
import ClientsMarquee from "@/components/ClientsMarquee";
import ServicesSection from "@/components/ServicesSection";
import ProjectsGrid from "@/components/ProjectsGrid";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <ClientsMarquee />
      
      <ProjectsGrid limit={4} />
      <Stats />
      
      <ServicesSection />
      <Testimonials />
      <CTA />
    </>
  );
}
