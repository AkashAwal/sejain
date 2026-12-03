import type { Metadata } from "next";
import MobileHero from "@/components/MobileHero";
import HeroGallery from "@/components/HeroGallery";
import SplitLogoReveal from "@/components/SplitLogoReveal";
import ArtistIntro from "@/components/ArtistIntro";
import ArtworkCarousel from "@/components/ArtworkCarousel";
import AcademyIntro from "@/components/AcademyIntro";
import ScrollZoomImage from "@/components/ScrollZoomImage";
import ArtGridSection from "@/components/ArtGridSection";
import BlogSection from "@/components/BlogSection";
import CTASection from "@/components/CTASection";
import { SITE_NAME, SITE_URL } from "@/lib/constants";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Tells search engines the site name to show instead of the bare domain
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  alternateName: ["Sejain", "Sejain Creations", "sejain.in"],
  url: `${SITE_URL}/`,
};

export default function Home() {
  return (
    <main className="w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <MobileHero />
      <HeroGallery />
      <SplitLogoReveal />
      <ArtistIntro />
      <ArtworkCarousel />
      <AcademyIntro />
      <ScrollZoomImage />
      <ArtGridSection />
      <BlogSection />
      <CTASection />
    </main>
  );
}
