import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProvasSocial from "@/components/ProvasSocial";
import Servicos from "@/components/Servicos";
import ComoFunciona from "@/components/ComoFunciona";
import Depoimentos from "@/components/Depoimentos";
import FAQ from "@/components/FAQ";
import CTAFinal from "@/components/CTAFinal";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

// 71Burguer — página única (single page).
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProvasSocial />
        <Servicos />
        <ComoFunciona />
        <Depoimentos />
        <FAQ />
        <CTAFinal />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
