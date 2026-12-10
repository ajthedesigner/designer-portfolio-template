import { HomeAbout, HomeApproach, HomeCollaboration, HomeContact, HomeCredentials, HomeExperience, HomeHero, HomeWork } from "@/components/home/HomeSections";
import { RevealOnScroll } from "@/components/home/HomeInteractive";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./home.css";

export default function Home() {
  // #top lives on the wrapper, not the hero: the hero is pinned by the scroll intro, so its box moves.
  return (
    <div className="hp" id="top">
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <HomeHero />
        <HomeWork />
        <HomeAbout />
        <HomeApproach />
        <HomeExperience />
        <HomeCollaboration />
        <HomeCredentials />
        <HomeContact />
      </main>
      <SiteFooter />
      <RevealOnScroll />
    </div>
  );
}
