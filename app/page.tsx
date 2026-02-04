import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { TrustBadges } from "@/components/trust-badges";
import { Fleet } from "@/components/fleet";
import { Coverage } from "@/components/coverage";
import { CTA } from "@/components/cta";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <TrustBadges />
      <Fleet />
      <Coverage />
      <CTA />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
