import Header from '@/components/landing/header';
import HeroSection from '@/components/landing/hero-section';
import FeaturesSection from '@/components/landing/features-section';
import EquipmentSection from '@/components/landing/equipment-section';
import PricingSection from '@/components/landing/pricing-section';
import FaqSection from '@/components/landing/faq-section';
import Footer from '@/components/landing/footer';
import AiChatSection from '@/components/landing/ai-chat-section';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <EquipmentSection />
        <PricingSection />
        <FaqSection />
        <AiChatSection />
      </main>
      <Footer />
    </div>
  );
}
