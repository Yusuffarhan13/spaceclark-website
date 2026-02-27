"use client"

import { GLSLHills } from "@/components/ui/glsl-hills";
import Featured_05 from "@/components/ui/globe-feature-section";
import { Feature1 } from "@/components/ui/feature-1";
import { Features } from "@/components/blocks/features-8";
import ElegantCarousel from "@/components/ui/elegant-carousel";
import GridFeaturesSection from "@/components/blocks/grid-features-section";
import CircularTestimonials from "@/components/ui/circular-testimonials";
import { GlowingStarsBackgroundCard, GlowingStarsTitle, GlowingStarsDescription } from "@/components/ui/glowing-background-stars-card";
import { Component as Footer } from "@/components/ui/footer-taped-design";
import PillMorphTabs from "@/components/ui/pill-morph-tabs";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

function NrcslSection() {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <div id="nrcsl" style={{ background: "#060507", width: "100%", display: "flex", alignItems: "center", justifyContent: "center", padding: isMobile ? "3rem 0" : "6rem 0" }}>
      <div style={{ width: "100%", display: "flex", flexDirection: isMobile ? "column" : "row", alignItems: "center", gap: isMobile ? "2rem" : "5rem", background: "linear-gradient(135deg, #111 0%, #1a1a1a 100%)", borderTop: "1px solid #222", borderBottom: "1px solid #222", padding: isMobile ? "2rem 1.5rem" : "5rem 6rem", minHeight: isMobile ? "auto" : "600px" }}>
        <div style={{ flexShrink: 0 }}>
          <img src="/nrcsl-emblem.png" alt="National Rocketry Championship Sri Lanka" style={{ width: isMobile ? "180px" : "420px", height: isMobile ? "180px" : "420px", objectFit: "contain" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: isMobile ? "1rem" : "1.75rem", textAlign: isMobile ? "center" : "left", alignItems: isMobile ? "center" : "flex-start" }}>
          <p style={{ color: "#0582CA", fontSize: isMobile ? "0.75rem" : "1rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase" }}>Organised by Space Clarke</p>
          <h2 style={{ color: "#f7f7ff", fontSize: isMobile ? "1.5rem" : "3.5rem", fontWeight: 700, lineHeight: 1.15 }}>National Rocketry Championship Sri Lanka 2026/27</h2>
          <p style={{ color: "#a1a1aa", fontSize: isMobile ? "0.9rem" : "1.35rem", lineHeight: 1.7 }}>Sri Lanka's first national-level rocketry competition — a platform for school students, university teams, and independent participants to design, build, and launch rockets.</p>
          <div style={{ display: "flex", gap: isMobile ? "1.5rem" : "3rem", marginTop: "0.5rem" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
              <span style={{ color: "#666", fontSize: isMobile ? "0.65rem" : "0.875rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Applications Open</span>
              <span style={{ color: "#f7f7ff", fontSize: isMobile ? "0.9rem" : "1.25rem", fontWeight: 500 }}>1 July 2026</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
              <span style={{ color: "#666", fontSize: isMobile ? "0.65rem" : "0.875rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>Championship Event</span>
              <span style={{ color: "#f7f7ff", fontSize: isMobile ? "0.9rem" : "1.25rem", fontWeight: 500 }}>January 2027</span>
            </div>
          </div>
          <a href="mailto:nrcsl@spaceclarke.com" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", color: "#0582CA", fontSize: isMobile ? "0.9rem" : "1.2rem", fontWeight: 500, marginTop: "0.5rem", textDecoration: "none" }}>
            Learn More
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor" style={{ width: "1.25rem", height: "1.25rem" }}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}

const testimonials = [
  {
    quote:
      "To design, develop, and deliver reliable aeronautical, space, UAV, satellite communication, and aviation solutions that support governments, enterprises, and research institutions across South Asia and beyond.",
    name: "Mission",
    designation: "Space Clarke",
    src: "/testimonial-1.jpg",
  },
  {
    quote:
      "To become a leading space and aviation solutions company in South Asia, advancing innovation in space technologies, satellite communications, UAV systems, and aviation services while elevating Sri Lanka as a trusted hub for high-technology excellence.",
    name: "Vision",
    designation: "Space Clarke",
    src: "/testimonial-2.jpg",
  },
  {
    quote:
      "Engineering intelligent orbital systems for the next generation of aviation and space infrastructure, driven by innovation, precision, and a commitment to advancing connectivity across South Asia and beyond.",
    name: "Purpose",
    designation: "Space Clarke",
    src: "/testimonial-3.jpg",
  },
];

export default function Home() {
  return (
    <div>
      {/* Sticky Nav Tabs */}
      <div style={{ position: "fixed", top: 0, left: 0, width: "100%", zIndex: 50, display: "flex", justifyContent: "center", padding: "1rem 0", pointerEvents: "none" }}>
        <div style={{ pointerEvents: "auto" }}>
          <PillMorphTabs
            defaultValue="home"
            className="text-lg"
            items={[
              { value: "home", label: "Home" },
              { value: "about", label: "About" },
              { value: "features", label: "Features" },
              { value: "programs", label: "Programs" },
              { value: "nrcsl", label: "NRCSL" },
            ]}
            onValueChange={(val) => {
              const el = document.getElementById(val);
              if (el) el.scrollIntoView({ behavior: "smooth" });
            }}
          />
        </div>
      </div>

      {/* Hero Section */}
      <div id="home" style={{ position: "relative", display: "flex", width: "100%", height: "100vh", flexDirection: "column", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
        <GLSLHills/>
        <div style={{ position: "absolute", top: "22%", zIndex: 10, textAlign: "center", color: "#9ca3af", display: "flex", flexDirection: "column", gap: "1.5rem", pointerEvents: "none" }}>
          <motion.div
            style={{ display: "flex", justifyContent: "center" }}
            initial={{ opacity: 0, y: -40, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <img src="/Space_Clarke_icon.png" alt="Space Clarke" style={{ width: "20rem", height: "20rem", objectFit: "contain" }} />
          </motion.div>
          <motion.h1
            style={{ fontWeight: 600, fontSize: "4.5rem", whiteSpace: "pre-wrap" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          >
            <span style={{ fontStyle: "italic", fontSize: "3.75rem", fontWeight: 700, color: "#000" }}>SPACE CLARKE</span>
          </motion.h1>
          <motion.p
            style={{ fontSize: "0.875rem", fontWeight: 400, color: "#6b7280" }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
          >
            Engineering Intelligent Orbital Systems for the Next Generation of Aviation and Space Infrastructure.
          </motion.p>
        </div>
      </div>

      {/* Section 2 */}
      <div id="about" style={{ width: "100%", background: "#ffffff", padding: "2rem 2rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Featured_05 />
      </div>

      {/* Section 3 - Feature */}
      <div style={{ width: "100%", background: "#ffffff", padding: "1rem 2rem 2rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Feature1
          title="AI-Enabled LEO Satellite Communications for Next-Gen Aviation & UAVs"
          description="A multidisciplinary program integrating Low Earth Orbit satellite connectivity, AI-driven network slicing, advanced aviation navigation augmentation, UAV communication resilience, and Space Air Ground Integrated Network intelligence, engineered under a formal systems engineering lifecycle."
          imageSrc="/leo-sidepic.jpg"
        />
      </div>

      {/* Section 4 - Features */}
      <div id="features">
        <Features />
      </div>

      {/* Section 5 - Carousel */}
      <ElegantCarousel />

      {/* Section 6 - Grid Features */}
      <GridFeaturesSection />

      {/* Section 7 - Testimonials */}
      <div style={{ background: "#060507", width: "100%", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "4rem 1rem" }}>
        <div style={{ maxWidth: "100%", width: "100%", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
          <CircularTestimonials
            testimonials={testimonials}
            autoplay={true}
            colors={{
              name: "#f7f7ff",
              designation: "#e1e1e1",
              testimony: "#f1f1f7",
              arrowBackground: "#0582CA",
              arrowForeground: "#141414",
              arrowHoverBackground: "#f7f7ff",
            }}
            fontSizes={{
              name: "28px",
              designation: "20px",
              quote: "20px",
            }}
          />
        </div>
      </div>

      {/* Section 8 - Glowing Stars Cards */}
      <div id="programs" style={{ background: "#060507", width: "100%", display: "flex", alignItems: "center", justifyContent: "center", padding: "6rem 4rem", gap: "3rem" }}>
        <GlowingStarsBackgroundCard className="!max-w-none !max-h-none !h-[32rem] !w-full !p-8">
          <GlowingStarsTitle className="!text-4xl">University-Level Research</GlowingStarsTitle>
          <div className="flex justify-between items-end">
            <GlowingStarsDescription className="!text-xl !max-w-none">
              AI-Enabled Low Earth Orbit (LEO) Satellite Communications for Next-Generation Aviation and UAVs
            </GlowingStarsDescription>
            <a href="https://docs.google.com/forms/d/e/1FAIpQLSfOZc0G5Da0fOb2-5LpSd3yZuQCY4g-d4V-3qXvSwdX7SgCVA/viewform" target="_blank" rel="noopener noreferrer" className="h-12 w-12 rounded-full bg-[hsla(0,0%,100%,.1)] flex items-center justify-center shrink-0 cursor-pointer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="h-6 w-6 text-white stroke-2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                />
              </svg>
            </a>
          </div>
        </GlowingStarsBackgroundCard>
        <GlowingStarsBackgroundCard className="!max-w-none !max-h-none !h-[32rem] !w-full !p-8">
          <GlowingStarsTitle className="!text-4xl">School & A/L Student Exposure Program</GlowingStarsTitle>
          <div className="flex justify-between items-end">
            <GlowingStarsDescription className="!text-xl !max-w-none">
              AI-Enabled Low Earth Orbit (LEO) Satellite Project
            </GlowingStarsDescription>
            <a href="https://docs.google.com/forms/d/e/1FAIpQLSc4uMRr39p53ct1H7dx07Kpa7AooKEM0pmA5MKE3ZU3sNyk9w/viewform" target="_blank" rel="noopener noreferrer" className="h-12 w-12 rounded-full bg-[hsla(0,0%,100%,.1)] flex items-center justify-center shrink-0 cursor-pointer">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
                className="h-6 w-6 text-white stroke-2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
                />
              </svg>
            </a>
          </div>
        </GlowingStarsBackgroundCard>
      </div>

      {/* Section 9 - NRCSL */}
      <NrcslSection />

      {/* Footer */}
      <div style={{ background: "#F0F0F0", width: "100%", padding: "2rem 0", display: "flex", justifyContent: "center" }}>
        <Footer />
      </div>
    </div>
  );
}
