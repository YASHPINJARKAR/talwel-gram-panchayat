// import { MapPin, Users, Building2, Landmark } from "lucide-react";
// import { useLanguage } from "@/contexts/LanguageContext";
// import villageLandscape from "@/assets/village-landscape.jpg";

// const AboutSection = () => {
//   const { t } = useLanguage();
//   const stats = [
//     { icon: MapPin, label: t.nav.home, value: t.villageName },
//     { icon: Users, label: t.population, value: t.population },
//     { icon: Building2, label: t.district, value: t.districtVal },
//     { icon: Landmark, label: t.state, value: t.stateVal },
//   ];

//   return (
//     <section id="about" className="py-16 bg-card">
//       <div className="container">
//         <h2 className="text-3xl font-heading font-bold text-center mb-10 text-foreground">{t.aboutTitle}</h2>
//         <div className="grid md:grid-cols-2 gap-10 items-center">
//           <div>
//             <img src={villageLandscape} alt="Talwel Village" className="rounded-lg shadow-lg w-full h-72 object-cover" />
//           </div>
//           <div>
//             <p className="text-muted-foreground leading-relaxed mb-6">{t.aboutDesc}</p>
//             <div className="grid grid-cols-2 gap-4">
//               {stats.map((s) => (
//                 <div key={s.label} className="flex items-center gap-3 bg-muted p-3 rounded-md">
//                   <s.icon className="text-accent shrink-0" size={22} />
//                   <div>
//                     <p className="text-xs text-muted-foreground">{s.label}</p>
//                     <p className="font-heading font-semibold text-foreground">{s.value}</p>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default AboutSection;




import { MapPin, Users, Building2, Landmark } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import villageLandscape from "@/assets/village-landscape.jpg";

const AboutSection = () => {
  const { t } = useLanguage();
  const stats = [
    { icon: MapPin, label: t.aboutStats?.village || "Village", value: t.aboutStats?.villageVal || "Talwel" },
    { icon: Users, label: t.aboutStats?.population || "Population", value: t.aboutStats?.populationVal || "3,500+" },
    { icon: Building2, label: t.aboutStats?.households || "Households", value: t.aboutStats?.householdsVal || "850+" },
    { icon: Landmark, label: t.aboutStats?.initiative || "Initiative", value: t.aboutStats?.initiativeVal || "Smart Gram" },
  ];

  return (
    <section id="about" className="py-16 bg-card">
      <div className="container">
        <h2 className="text-3xl font-heading font-bold text-center mb-10 text-foreground">
          {t.aboutTitle}
        </h2>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <img 
              src={villageLandscape} 
              alt="Talwel Village" 
              className="rounded-lg shadow-lg w-full h-72 object-cover" 
            />
          </div>
          <div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              {t.aboutDesc}
            </p>
            <div className="grid grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.label} className="flex items-center gap-3 bg-muted p-3 rounded-md">
                  <s.icon className="text-accent shrink-0" size={22} />
                  <div>
                    <p className="text-xs text-muted-foreground">{s.label}</p>
                    <p className="font-heading font-semibold text-foreground">{s.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
