import SplashScreen from "@/components/splash-screen";
import Header from "@/components/header";
import Hero from "@/components/hero";
import Services from "@/components/services";
import FinalSlider from "@/components/final-slider";
import Footer from "@/components/footer";
import WhatsappFloating from "@/components/whatsapp-floating";

export default function Home() {
  return (
    <>
      <SplashScreen />
      <Header />

      <main className="flex flex-col bg-white text-slate-900">
        <Hero />
        <Services />
        <FinalSlider />
        <Footer />
      </main>

      <WhatsappFloating />
    </>
  );
}
