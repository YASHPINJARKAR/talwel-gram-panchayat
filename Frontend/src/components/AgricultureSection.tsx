import { TrendingUp, CloudRain, FlaskConical, Sprout, HandCoins, Building, Bug, BarChart3 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const iconMap = [
  { key: "cropPrice", icon: TrendingUp },
  { key: "weather", icon: CloudRain },
  { key: "soil", icon: FlaskConical },
  { key: "fertilizer", icon: Sprout },
  { key: "farmerScheme", icon: HandCoins },
  { key: "govProgram", icon: Building },
  { key: "cropDisease", icon: Bug },
  { key: "marketPrice", icon: BarChart3 },
] as const;

const AgricultureSection = () => {
  const { t } = useLanguage();

  return (
    <section id="agriculture" className="py-16 bg-card">
      <div className="container">
        <h2 className="text-3xl font-heading font-bold text-center mb-10 text-foreground">{t.agriTitle}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {iconMap.map(({ key, icon: Icon }) => {
            const s = t.agriServices[key];
            return (
              <div key={key} className="bg-card border border-border rounded-lg p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-200">
                <div className="w-12 h-12 rounded-md gradient-green flex items-center justify-center mb-4">
                  <Icon className="text-secondary-foreground" size={22} />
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

export default AgricultureSection;
