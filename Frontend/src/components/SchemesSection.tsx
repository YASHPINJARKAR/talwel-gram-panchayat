import { Home, Sprout, GraduationCap, Shield, Heart, Landmark, Briefcase, Flame, Baby, Coins, Tractor, Building } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const schemes = [
  { 
    icon: Home, 
    title: "PM Awas Yojana", 
    desc: "Housing scheme for rural families to build pucca houses under government subsidy.",
    url: "https://pmaymis.gov.in/"
  },
  { 
    icon: Sprout, 
    title: "PM Kisan Yojana", 
    desc: "Direct income support of ₹6,000/year for small and marginal farmers.",
    url: "https://pmkisan.gov.in/"
  },
  { 
    icon: Landmark, 
    title: "PM Jan Dhan Yojana", 
    desc: "Financial inclusion program ensuring access to financial services like bank accounts.",
    url: "https://pmjdy.gov.in/"
  },
  { 
    icon: Heart, 
    title: "Ayushman Bharat (PMJAY)", 
    desc: "Health insurance for low income earners providing coverage of up to ₹5 lakh/family.",
    url: "https://nha.gov.in/"
  },
  { 
    icon: Briefcase, 
    title: "MNREGA", 
    desc: "Employment guarantee scheme providing at least 100 days of manual work to rural households.",
    url: "https://nrega.nic.in/"
  },
  { 
    icon: Flame, 
    title: "PM Ujjwala Yojana", 
    desc: "Providing LPG connections to women from Below Poverty Line (BPL) households.",
    url: "https://www.pmuy.gov.in/"
  },
  { 
    icon: Baby, 
    title: "Sukanya Samridhi Yojana", 
    desc: "Small deposit scheme for the girl child to fulfill education and marriage needs.",
    url: "https://www.nsiindia.gov.in/"
  },
  { 
    icon: Coins, 
    title: "PM Mudra Yojana", 
    desc: "Providing loans up to ₹10 lakh to non-corporate, non-farm small/micro enterprises.",
    url: "https://www.mudra.org.in/"
  },
  { 
    icon: Tractor, 
    title: "PM Fasal Bima Yojana", 
    desc: "Crop insurance scheme to support sustainable production in agriculture sector.",
    url: "https://pmfby.gov.in/"
  },
  { 
    icon: Building, 
    title: "PM Gramin Awas Yojana", 
    desc: "Providing formal housing and basic amenities to rural homeless populations.",
    url: "https://pmayg.nic.in/"
  },
  { 
    icon: GraduationCap, 
    title: "Scholarship Scheme", 
    desc: "Educational scholarships for students from economically weaker sections.",
    url: "https://scholarships.gov.in/"
  },
  { 
    icon: Shield, 
    title: "Farmer Insurance Scheme", 
    desc: "Crop insurance to protect farmers against natural calamities and losses.",
    url: "https://pmfby.gov.in/"
  },
];

const SchemesSection = () => {
  const { t } = useLanguage();

  return (
    <section id="schemes" className="py-16 bg-card">
      <div className="container">
        <h2 className="text-3xl font-heading font-bold text-center mb-10 text-foreground">{t.schemesTitle}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {schemes.map((s) => (
            <div key={s.title} className="bg-card border border-border rounded-lg p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-200 flex flex-col h-full">
              <div className="w-12 h-12 rounded-md gradient-saffron flex items-center justify-center mb-4 shrink-0">
                <s.icon className="text-primary-foreground" size={22} />
              </div>
              <h3 className="font-heading font-semibold text-foreground mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground mb-6 flex-grow">{s.desc}</p>
              <a 
                href={s.url} 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-block text-accent font-semibold text-sm hover:underline mt-auto"
              >
                Visit Official Website →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SchemesSection;
