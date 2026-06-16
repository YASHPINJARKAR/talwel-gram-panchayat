// import { Phone } from "lucide-react";
// import { useLanguage } from "@/contexts/LanguageContext";

// const MembersSection = () => {
//   const { t } = useLanguage();

//   const members = [
//     { name: "सौ. अलकाताई मि. बोंडे", role: t.sarpanch, color: "gradient-saffron" },
//     { name: "श्री. उमेश ल. गवई", role: t.upSarpanch, color: "gradient-green" },
//     { name: "शुभम विनोद खंडारे", role: t.member, color: "gradient-blue" },
//     { name: "श्रीमती पदमा अ. गावंड", role: t.member, color: "gradient-blue" },
//     { name: "रणका निकेश खुराड", role: t.member, color: "gradient-blue" },
//     { name: "श्री. प्रविण सुधाकर काळे", role: t.member, color: "gradient-blue" },
//     { name: "सौ. सोनाली अविनाश वानरखेड", role: t.member, color: "gradient-blue" },
//     { name: "सोनाली गजेंद्र इंगळे", role: t.member, color: "gradient-blue" },
//     { name: "शारदा प्रदिप देशमुख", role: t.member, color: "gradient-blue" },
//     { name: "श्री. रामदास जन्नशाराम मे श्राम", role: t.member, color: "gradient-blue" },
//     { name: "अतुल नदीक शार काळे", role: t.member, color: "gradient-blue" },
//     { name: "पद्मा हरीभाऊ चौधरी", role: t.member, color: "gradient-blue" },
//   ];

//   return (
//     <section id="members" className="py-16 section-alt">
//       <div className="container">
//         <h2 className="text-3xl font-heading font-bold text-center mb-10 text-foreground">{t.membersTitle}</h2>
//         <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
//           {members.map((m) => (
//             <div key={m.name} className="bg-card rounded-lg border border-border shadow-sm hover:shadow-md transition-shadow hover:-translate-y-1 transition-transform duration-200 overflow-hidden">
//               <div className={`${m.color} h-2`} />
//               <div className="p-5 text-center">
//                 <div className="w-20 h-20 rounded-full bg-muted mx-auto mb-3 flex items-center justify-center text-2xl font-heading font-bold text-accent">
//                   {m.name.charAt(0)}
//                 </div>
//                 <h3 className="font-heading font-semibold text-foreground">{m.name}</h3>
//                 <p className="text-sm text-muted-foreground mb-3">{m.role}</p>
//                 <div className="flex items-center justify-center gap-1 text-accent text-sm">
//                   <Phone size={14} />
//                   <span>+91 98XXX XXXXX</span>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default MembersSection;




import { Phone } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const MembersSection = () => {
  const { t } = useLanguage();

  const memberDetails = [
    { color: "gradient-saffron", phone: "9852454563" },
    { color: "gradient-green", phone: "9356897410" },
    { color: "gradient-blue", phone: "9024578963" },
    { color: "gradient-blue", phone: "9454652302" },
    { color: "gradient-blue", phone: "9000587896" },
    { color: "gradient-blue", phone: "9789654123" },
    { color: "gradient-blue", phone: "9012457896" },
    { color: "gradient-blue", phone: "9369874521" },
    { color: "gradient-blue", phone: "9458796896" },
    { color: "gradient-blue", phone: "9895636985" },
    { color: "gradient-blue", phone: "9852258963" },
    { color: "gradient-blue", phone: "9960454253" },
  ];

  const members = (t.membersList || []).map((m, index) => ({
    ...m,
    color: memberDetails[index]?.color || "gradient-blue",
    phone: memberDetails[index]?.phone || "98XXXXXXXX",
  }));

  return (
    <section id="members" className="py-16 section-alt">
      <div className="container">
        <h2 className="text-3xl font-heading font-bold text-center mb-4 text-foreground">
          {t.membersTitle}
        </h2>
        <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
          {t.membersSubtitle || "Our dedicated team working for the development of Talwel village"}
        </p>
        
        {/* Grid layout - 4 columns on desktop, 2 on tablet, 1 on mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {members.map((m) => (
            <div 
              key={m.name} 
              className="bg-card rounded-lg border border-border shadow-sm hover:shadow-md transition-shadow hover:-translate-y-1 transition-transform duration-200 overflow-hidden"
            >
              <div className={`${m.color} h-2`} />
              <div className="p-5 text-center">
                <div className="w-20 h-20 rounded-full bg-muted mx-auto mb-3 flex items-center justify-center text-2xl font-heading font-bold text-accent">
                  {m.name.charAt(0)}
                </div>
                <h3 className="font-heading font-semibold text-foreground text-lg">
                  {m.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-3">
                  {m.role}
                </p>
                <a 
                  href={`tel:${m.phone}`} 
                  className="flex items-center justify-center gap-1 text-accent text-sm hover:underline"
                >
                  <Phone size={14} />
                  <span>+91 {m.phone}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MembersSection;
