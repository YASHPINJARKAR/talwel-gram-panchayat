
import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import MembersSection from "@/components/MembersSection";
import DashboardSection from "@/components/DashboardSection";
import NewsSection from "@/components/NewsSection";
import SchemesSection from "@/components/SchemesSection";
import ServicesSection from "@/components/ServicesSection";
import TaxSection from "@/components/TaxSection";
import ComplaintSection from "@/components/ComplaintSection";
import CleanVillageSection from "@/components/CleanVillageSection";
import SmartVillageSection from "@/components/SmartVillageSection";
import AgricultureSection from "@/components/AgricultureSection";
import GovernanceSection from "@/components/GovernanceSection";
import MapSection from "@/components/MapSection";
import GallerySection from "@/components/GallerySection";
import EmergencySection from "@/components/EmergencySection";
import Footer from "@/components/Footer";
import ChatbotUI from "@/components/ChatbotUI";

const Index = () => (
  <div className="min-h-screen">
    <Header />
    <HeroSection />
    <AboutSection />      {/* Now right after Hero */}
    <MembersSection />    {/* Now right after About */}
    <DashboardSection />
    <NewsSection />
    <SchemesSection />
    <ServicesSection />
    <TaxSection />
    <ComplaintSection />
    <CleanVillageSection />
    <SmartVillageSection />
    <AgricultureSection />
    <GovernanceSection />
    <MapSection />
    <GallerySection />
    <EmergencySection />
    <Footer />
    <ChatbotUI />
  </div>
);

export default Index;
