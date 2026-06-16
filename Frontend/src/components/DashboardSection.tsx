import { useEffect, useRef, useState } from "react";
import { FolderCheck, FolderClock, FolderOpen, IndianRupee } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const AnimatedCounter = ({ target, decimal, prefix, suffix }: { target: number; decimal?: boolean; prefix?: string; suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const steps = 40;
          const increment = target / steps;
          let current = 0;
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) { setCount(target); clearInterval(timer); }
            else setCount(current);
          }, 1500 / steps);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-3xl font-heading font-bold text-foreground">
      {prefix}{decimal ? count.toFixed(1) : Math.floor(count)}{suffix}
    </div>
  );
};

const DashboardSection = () => {
  const { t } = useLanguage();
  const stats = [
    { icon: FolderOpen, label: t.totalProjects, value: 24, suffix: "" },
    { icon: FolderCheck, label: t.completed, value: 18, suffix: "" },
    { icon: FolderClock, label: t.running, value: 6, suffix: "" },
    { icon: IndianRupee, label: t.fundsUsed, value: 1.2, suffix: " Crore", prefix: "₹", decimal: true },
  ];

  return (
    <section className="py-16 section-alt">
      <div className="container">
        <h2 className="text-3xl font-heading font-bold text-center mb-10 text-foreground">{t.dashboardTitle}</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="bg-card border border-border rounded-lg p-6 text-center hover:shadow-md transition-shadow">
              <s.icon className="mx-auto text-accent mb-3" size={32} />
              <AnimatedCounter target={s.value} decimal={s.decimal} prefix={s.prefix} suffix={s.suffix} />
              <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DashboardSection;
