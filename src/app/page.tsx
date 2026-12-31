import { Approach } from "@/components/Approach";
import { Audience } from "@/components/Audience";
import { CaseStrip } from "@/components/CaseStrip";
import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { Fees } from "@/components/Fees";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Library } from "@/components/Library";
import { Nav } from "@/components/Nav";
import { PullQuote } from "@/components/PullQuote";
import { Purpose } from "@/components/Purpose";
import { Standards } from "@/components/Standards";
import { Story } from "@/components/Story";
import { Subjects } from "@/components/Subjects";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <CaseStrip />
        <Subjects />
        <Audience />
        <Purpose />
        <PullQuote />
        <Story />
        <Library />
        <Approach />
        <Standards />
        <Fees />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
