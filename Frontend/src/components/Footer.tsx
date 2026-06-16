import { Mail, MapPin, ExternalLink } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-foreground text-primary-foreground py-12">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-heading font-bold text-lg mb-3">{t.brandName}</h3>
            <div className="space-y-2 text-sm text-primary-foreground/80">
              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0" />
                <span className="whitespace-pre-line">{t.footerAddress}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span>{t.footerEmail}</span>
              </div>
            </div>
          </div>
          <div>
            <h3 className="font-heading font-bold text-lg mb-3">{t.quickLinks}</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              {[t.nav.home, t.nav.about, t.nav.services, t.nav.schemes, t.nav.gallery].map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-primary transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-heading font-bold text-lg mb-3">{t.govPortals}</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              {["Digital India", "India.gov.in", "Maharashtra.gov.in", "ePanchayat"].map((l) => (
                <li key={l} className="flex items-center gap-1">
                  <ExternalLink size={12} />
                  <span className="hover:text-primary transition-colors cursor-pointer">{l}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-primary-foreground/20 mt-8 pt-6 text-center text-sm text-primary-foreground/60">
          {t.footerCopy}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
