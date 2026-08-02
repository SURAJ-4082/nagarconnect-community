"use client";

import Hero from "@/components/dashboard/Hero";
import Features from "@/components/dashboard/Features";
// import CTA from "@/components/dashboard/CTA";
import Testimonials from "@/components/dashboard/Testimonials";
import Contact from "@/components/dashboard/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      {/* <CTA /> */}
      <Testimonials />
      <Contact />
    </>
  );
}
