import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import heroImg from "@/assets/hero-village.jpg";

const HeroSection = () => {
  const { t } = useLanguage();
  return (
    <section id="home" className="relative h-[500px] md:h-[600px] overflow-hidden">
      <img src={heroImg} alt="Talwel Village" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-foreground/60" />
      <div className="relative z-10 container h-full flex flex-col items-center justify-center text-center">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-3xl md:text-5xl lg:text-6xl font-heading font-extrabold text-primary-foreground text-shadow-hero mb-4"
        >
          {t.heroTitle}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-lg md:text-xl text-primary-foreground/90 mb-8 max-w-2xl"
        >
          {t.heroSub}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="flex gap-4 flex-wrap justify-center"
        >
          <a href="#services" className="gradient-blue text-primary-foreground px-6 py-3 rounded-md font-semibold hover:opacity-90 transition-opacity">
            {t.heroBtn1}
          </a>
          <a href="#complaint" className="gradient-green text-secondary-foreground px-6 py-3 rounded-md font-semibold hover:opacity-90 transition-opacity">
            {t.heroBtn2}
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
