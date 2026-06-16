// import { useState } from "react";
// import { Menu, X, Globe } from "lucide-react";
// import { useLanguage } from "@/contexts/LanguageContext";
// import type { Language } from "@/translations";
// import logo from "@/assets/logo.png";

// const langLabels: Record<Language, string> = { en: "English", hi: "हिन्दी", mr: "मराठी" };

// const Header = () => {
//   const [open, setOpen] = useState(false);
//   const [langOpen, setLangOpen] = useState(false);
//   const { t, lang, setLang } = useLanguage();

//   const navItems = [
//     { label: t.nav.home, href: "#home" },
//     { label: t.nav.about, href: "#about" },
//     { label: t.nav.members, href: "#members" },
//     { label: t.nav.services, href: "#services" },
//     { label: t.nav.tax, href: "#tax" },
//     { label: t.nav.complaint, href: "#complaint" },
//     { label: t.nav.schemes, href: "#schemes" },
//     { label: t.nav.cleanVillage, href: "#clean" },
//     { label: t.nav.smartVillage, href: "#smart" },
//     { label: t.nav.agriculture, href: "#agriculture" },
//     { label: t.nav.governance, href: "#governance" },
//     { label: t.nav.gallery, href: "#gallery" },
//     { label: t.nav.contact, href: "#contact" },
//   ];

//   return (
//     <header className="sticky top-0 z-50">
//       <div className="gradient-saffron text-primary-foreground text-center py-2 text-sm font-heading font-semibold tracking-wide">
//         {t.banner}
//       </div>
//       <nav className="bg-card shadow-md">
//         <div className="container flex items-center justify-between py-3">
//           <a href="#home" className="flex items-center gap-3">
//             <img src={logo} alt="Talwel Gram Panchayat Logo" className="h-12 w-12 object-contain" />
//             <div>
//               <span className="font-heading font-bold text-lg leading-tight block text-foreground">{t.brandName}</span>
//               <span className="text-xs text-muted-foreground">{t.brandSub}</span>
//             </div>
//           </a>

//           <div className="hidden xl:flex items-center gap-1">
//             {navItems.map((item) => (
//               <a key={item.href} href={item.href} className="px-2 py-2 text-xs font-medium text-foreground hover:text-accent transition-colors rounded-md hover:bg-muted">
//                 {item.label}
//               </a>
//             ))}
//             {/* Language Switcher */}
//             <div className="relative ml-2">
//               <button onClick={() => setLangOpen(!langOpen)} className="flex items-center gap-1 px-3 py-2 text-xs font-medium text-foreground hover:bg-muted rounded-md border border-border">
//                 <Globe size={14} />
//                 {langLabels[lang]}
//               </button>
//               {langOpen && (
//                 <div className="absolute right-0 top-full mt-1 bg-card border border-border rounded-md shadow-lg z-50 min-w-[120px]">
//                   {(Object.keys(langLabels) as Language[]).map((l) => (
//                     <button
//                       key={l}
//                       onClick={() => { setLang(l); setLangOpen(false); }}
//                       className={`block w-full text-left px-4 py-2 text-sm hover:bg-muted ${lang === l ? "font-bold text-accent" : "text-foreground"}`}
//                     >
//                       {langLabels[l]}
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>

//           <div className="flex items-center gap-2 xl:hidden">
//             {/* Mobile language */}
//             <div className="relative">
//               <button onClick={() => setLangOpen(!langOpen)} className="p-2 text-foreground">
//                 <Globe size={20} />
//               </button>
//               {langOpen && (
//                 <div className="absolute right-0 top-full mt-1 bg-card border border-border rounded-md shadow-lg z-50 min-w-[120px]">
//                   {(Object.keys(langLabels) as Language[]).map((l) => (
//                     <button
//                       key={l}
//                       onClick={() => { setLang(l); setLangOpen(false); }}
//                       className={`block w-full text-left px-4 py-2 text-sm hover:bg-muted ${lang === l ? "font-bold text-accent" : "text-foreground"}`}
//                     >
//                       {langLabels[l]}
//                     </button>
//                   ))}
//                 </div>
//               )}
//             </div>
//             <button onClick={() => setOpen(!open)} className="p-2 text-foreground">
//               {open ? <X size={24} /> : <Menu size={24} />}
//             </button>
//           </div>
//         </div>

//         {open && (
//           <div className="xl:hidden bg-card border-t border-border pb-4 max-h-[60vh] overflow-y-auto">
//             {navItems.map((item) => (
//               <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="block px-6 py-3 text-sm font-medium text-foreground hover:bg-muted">
//                 {item.label}
//               </a>
//             ))}
//           </div>
//         )}
//       </nav>
//     </header>
//   );
// };

// export default Header;




import { useState } from "react";
import { Menu, X, Globe, LogIn } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import type { Language } from "@/translations";
import logo from "@/assets/logo.png";
import { Link } from "react-router-dom";

const langLabels: Record<Language, string> = { en: "English", hi: "हिन्दी", mr: "मराठी" };

const Header = () => {
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { t, lang, setLang } = useLanguage();

  const navItems = [
    { label: t.nav.home, href: "#home" },
    { label: t.nav.about, href: "#about" },
    { label: t.nav.members, href: "#members" },
    { label: t.nav.services, href: "#services" },
    { label: t.nav.tax, href: "#tax" },
    { label: t.nav.complaint, href: "#complaint" },
    { label: t.nav.schemes, href: "#schemes" },
    { label: t.nav.cleanVillage, href: "#clean" },
    { label: t.nav.smartVillage, href: "#smart" },
    { label: t.nav.agriculture, href: "#agriculture" },
    { label: t.nav.governance, href: "#governance" },
    { label: t.nav.gallery, href: "#gallery" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50">
      <div className="gradient-saffron text-primary-foreground text-center py-2 text-sm font-heading font-semibold tracking-wide">
        {t.banner}
      </div>
      <nav className="bg-card shadow-md">
        <div className="container flex items-center justify-between py-3">
          <a href="#home" className="flex items-center gap-3">
            <img src={logo} alt="Talwel Gram Panchayat Logo" className="h-12 w-12 object-contain" />
            <div>
              <span className="font-heading font-bold text-lg leading-tight block text-foreground">{t.brandName}</span>
              <span className="text-xs text-muted-foreground">{t.brandSub}</span>
            </div>
          </a>

          <div className="hidden xl:flex items-center gap-1">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="px-2 py-2 text-xs font-medium text-foreground hover:text-accent transition-colors rounded-md hover:bg-muted">
                {item.label}
              </a>
            ))}
            
            {/* Language Switcher */}
            <div className="relative ml-2">
              <button onClick={() => setLangOpen(!langOpen)} className="flex items-center gap-1 px-3 py-2 text-xs font-medium text-foreground hover:bg-muted rounded-md border border-border">
                <Globe size={14} />
                {langLabels[lang]}
              </button>
              {langOpen && (
                <div className="absolute right-0 top-full mt-1 bg-card border border-border rounded-md shadow-lg z-50 min-w-[120px]">
                  {(Object.keys(langLabels) as Language[]).map((l) => (
                    <button
                      key={l}
                      onClick={() => { setLang(l); setLangOpen(false); }}
                      className={`block w-full text-left px-4 py-2 text-sm hover:bg-muted ${lang === l ? "font-bold text-accent" : "text-foreground"}`}
                    >
                      {langLabels[l]}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* LOGIN BUTTON - Admin Panel Link */}
            <Link
              to="/admin"
              className="flex items-center gap-1 ml-2 bg-accent text-accent-foreground px-3 py-2 rounded-md hover:bg-accent/90 transition-colors text-xs font-medium"
            >
              <LogIn size={14} />
              <span>Admin</span>
            </Link>
          </div>

          <div className="flex items-center gap-2 xl:hidden">
            {/* Mobile language */}
            <div className="relative">
              <button onClick={() => setLangOpen(!langOpen)} className="p-2 text-foreground">
                <Globe size={20} />
              </button>
              {langOpen && (
                <div className="absolute right-0 top-full mt-1 bg-card border border-border rounded-md shadow-lg z-50 min-w-[120px]">
                  {(Object.keys(langLabels) as Language[]).map((l) => (
                    <button
                      key={l}
                      onClick={() => { setLang(l); setLangOpen(false); }}
                      className={`block w-full text-left px-4 py-2 text-sm hover:bg-muted ${lang === l ? "font-bold text-accent" : "text-foreground"}`}
                    >
                      {langLabels[l]}
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            {/* Mobile Login Button */}
            <Link
              to="/admin"
              className="bg-accent text-accent-foreground p-2 rounded-md"
            >
              <LogIn size={20} />
            </Link>
            
            {/* Mobile Menu Toggle */}
            <button onClick={() => setOpen(!open)} className="p-2 text-foreground">
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="xl:hidden bg-card border-t border-border pb-4 max-h-[60vh] overflow-y-auto">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="block px-6 py-3 text-sm font-medium text-foreground hover:bg-muted">
                {item.label}
              </a>
            ))}
            {/* Mobile Menu Admin Link */}
            <Link
              to="/admin"
              onClick={() => setOpen(false)}
              className="block px-6 py-3 text-sm font-medium text-accent bg-muted/50 hover:bg-muted border-t border-border mt-2"
            >
              <span className="flex items-center gap-2">
                <LogIn size={16} />
                Admin Login
              </span>
            </Link>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
