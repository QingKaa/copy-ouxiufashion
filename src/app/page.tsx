import { HeroSection } from "@/components/hero-section";
import { WhyChooseSection } from "@/components/why-choose-section";
import { EndToEndSection } from "@/components/end-to-end-section";
import { GlobalPartnerSection } from "@/components/global-partner-section";
import { ProductsSection } from "@/components/products-section";
import { ProcessSection } from "@/components/process-section";
import { StorySection } from "@/components/story-section";
import { ContactSection } from "@/components/contact-section";
import { CtaFormSection } from "@/components/cta-form-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <WhyChooseSection />
      <EndToEndSection />
      <GlobalPartnerSection />
      <ProductsSection />
      <ProcessSection />
      <StorySection />
      <ContactSection />
      <CtaFormSection />
    </>
  );
}
