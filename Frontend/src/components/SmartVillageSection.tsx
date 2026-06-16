import { Lightbulb, Droplets, Gauge, CloudSun, Camera, LayoutDashboard, Sun, Flame } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const iconMap = [
  { key: "streetlight", icon: Lightbulb },
  { key: "waterTank", icon: Droplets },
  { key: "waterLevel", icon: Gauge },
  { key: "weather", icon: CloudSun },
  { key: "cctv", icon: Camera },
  { key: "dashboard", icon: LayoutDashboard },
  { key: "solar", icon: Sun },
  { key: "heatmap", icon: Flame },
] as const;

const SmartVillageSection = () => {
  const { t } = useLanguage();

  return (
    <section id="smart" className="py-16 section-alt">
      <div className="container">
        <h2 className="text-3xl font-heading font-bold text-center mb-10 text-foreground">{t.smartTitle}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {iconMap.map(({ key, icon: Icon }) => {
            const s = t.smartServices[key];
            return (
              <div key={key} className="bg-card border border-border rounded-lg p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-200 text-center">
                <div className="w-14 h-14 rounded-full gradient-blue flex items-center justify-center mx-auto mb-4">
                  <Icon className="text-accent-foreground" size={24} />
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

export default SmartVillageSection;
