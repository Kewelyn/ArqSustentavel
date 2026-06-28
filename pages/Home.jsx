import React from "react";
import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import AboutSection from "@/components/landing/AboutSection";
import ProjectsSection from "@/components/landing/ProjectsSection";
import SustainabilitySection from "@/components/landing/SustainabilitySection";
import StatsSection from "@/components/landing/StatsSection";
import ProcessSection from "@/components/landing/ProcessSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F7F4EE]">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <SustainabilitySection />
      <StatsSection />
      <ProcessSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </div>
  );
}