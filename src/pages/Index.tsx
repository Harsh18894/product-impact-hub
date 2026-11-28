import AiLab from "@/components/v3/AiLab";
import Arc from "@/components/v3/Arc";
import Bye from "@/components/v3/Bye";
import Ledger from "@/components/v3/Ledger";
import LetsTalk from "@/components/v3/LetsTalk";
import Nav from "@/components/v3/Nav";
import Opening from "@/components/v3/Opening";
import Principle from "@/components/v3/Principle";
import SelectedWork from "@/components/v3/SelectedWork";
import Statement from "@/components/v3/Statement";
import Writing from "@/components/v3/Writing";
import WrongCalls from "@/components/v3/WrongCalls";
import SEO from "@/components/SEO";
import { CONTACT } from "@/lib/contact";

/**
 * The homepage (docs/redesign-plan.md): dark sections are where Harsh speaks, light
 * sections hold the evidence.
 */
const Index = () => (
  <div className="min-h-screen bg-v3-stage">
    <SEO
      title="Harsh Deep Singh — Product Manager | 0→1, Monetization & AI"
      description="Product manager. I took a product that had already failed once to a peak of ₹2 crore a month, then built the AI-led product that replaced it. Case studies, two solo-built AI products, and the calls I got wrong."
      path="/"
      image="/og/home.png"
      type="profile"
      jsonLd={{
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Harsh Deep Singh",
        jobTitle: "Senior Product Manager",
        url: "https://product-impact-hub-sage.vercel.app/",
        sameAs: [CONTACT.linkedin, CONTACT.github],
      }}
    />
    <Nav />
    <main>
      <Opening />
      <Statement />
      <Ledger />
      <SelectedWork />
      <Arc />
      <AiLab />
      <Writing />
      <WrongCalls />
      <Principle />
      <LetsTalk />
    </main>
    <Bye />
  </div>
);

export default Index;
