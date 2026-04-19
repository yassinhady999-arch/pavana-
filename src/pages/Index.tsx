import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MenuSection } from "@/components/MenuSection";
import { Offers } from "@/components/Offers";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { FloatingWhatsApp } from "@/components/WhatsAppButton";
import { CartProvider } from "@/context/CartContext";
import { CartDrawer } from "@/components/CartDrawer";

const Index = () => {
  return (
    <CartProvider>
      <div className="min-h-screen bg-background" dir="rtl">
        <Header />
        <main>
          <Hero />
          <MenuSection />
          <Offers />
          <About />
          <Contact />
        </main>
        <Footer />
        <FloatingWhatsApp />
        <CartDrawer />
      </div>
    </CartProvider>
  );
};

export default Index;
