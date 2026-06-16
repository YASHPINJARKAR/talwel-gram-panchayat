import { Users, Vote, MapPin, FileDown, Lightbulb, PieChart, BarChart3 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const iconMap = [
  { key: "gramSabha", icon: Users },
  { key: "voting", icon: Vote },
  { key: "ward", icon: MapPin },
  { key: "voterList", icon: FileDown },
  { key: "proposals", icon: Lightbulb },
  { key: "budget", icon: PieChart },
  { key: "progress", icon: BarChart3 },
] as const;

const GovernanceSection = () => {
  const { t } = useLanguage();

  return (
    <section id="governance" className="py-16 section-alt">
      <div className="container">
        <h2 className="text-3xl font-heading font-bold text-center mb-10 text-foreground">{t.govTitle}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {iconMap.map(({ key, icon: Icon }) => {
            const s = t.govServices[key];
            return (
              <div key={key} className="bg-card border border-border rounded-lg p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                <div className="w-12 h-12 rounded-md gradient-saffron flex items-center justify-center mb-4">
                  <Icon className="text-primary-foreground" size={22} />
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default GovernanceSection;
