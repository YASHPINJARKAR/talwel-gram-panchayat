import { Shield, Ambulance, Flame, Building2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const contacts = [
  { icon: Shield, name: "Police", number: "100", color: "gradient-blue" },
  { icon: Ambulance, name: "Ambulance", number: "108", color: "gradient-green" },
  { icon: Flame, name: "Fire Service", number: "101", color: "gradient-saffron" },
  { icon: Building2, name: "Gram Panchayat Office", number: "+91 712-XXXXXXX", color: "gradient-blue" },
];

const EmergencySection = () => {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-16 section-alt">
      <div className="container">
        <h2 className="text-3xl font-heading font-bold text-center mb-10 text-foreground">{t.emergencyTitle}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contacts.map((c) => (
            <div key={c.name} className="bg-card border border-border rounded-lg p-6 text-center hover:shadow-md transition-shadow">
              <div className={`w-14 h-14 rounded-full ${c.color} flex items-center justify-center mx-auto mb-4`}>
                <c.icon className="text-primary-foreground" size={24} />
              </div>
              <h3 className="font-heading font-semibold text-foreground mb-1">{c.name}</h3>
              <p className="text-accent font-bold text-lg">{c.number}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EmergencySection;
