import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Programs } from "@/components/Programs";
import { WhyUs } from "@/components/WhyUs";
import { Trainers } from "@/components/Trainers";
import { Gallery } from "@/components/Gallery";
import { Membership } from "@/components/Membership";
import { Testimonials } from "@/components/Testimonials";
import { Faq } from "@/components/Faq";
import { Contact } from "@/components/Contact";
import { StructuredData } from "@/components/StructuredData";

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <Hero />
      <About />
      <Programs />
      <WhyUs />
      <Trainers />
      <Gallery />
      <Membership />
      <Testimonials />
      <Faq />
      <Contact />
    </>
  );
}
