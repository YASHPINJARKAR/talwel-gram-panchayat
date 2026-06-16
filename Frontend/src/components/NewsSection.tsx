import { useState } from "react";
import { Calendar, Clock, MapPin, User, X, CheckCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const NewsSection = () => {
  const { t } = useLanguage();
  const newsItems = t.newsSection?.items || [];
  const [selectedNews, setSelectedNews] = useState<null | typeof newsItems[0]>(null);

  const isPastDate = (dateStr: string) => {
    const today = new Date("2026-06-16"); // Use fixed current time for consistency with metadata
    const eventDate = new Date(dateStr);
    return eventDate < today;
  };

  return (
    <section id="news" className="py-16 section-alt">
      <div className="container">
        <h2 className="text-3xl font-heading font-bold text-center mb-10 text-foreground">{t.newsTitle}</h2>
        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {newsItems.map((n) => {
            const completed = isPastDate(n.date);
            return (
              <div 
                key={n.title} 
                onClick={() => setSelectedNews(n)}
                className="bg-card border border-border rounded-lg p-5 hover:shadow-md hover:-translate-y-1 transition-all duration-200 cursor-pointer relative"
              >
                <div className="flex items-center gap-2 text-xs text-accent mb-2">
                  <Calendar size={14} />
                  <span>{n.date}</span>
                  {completed && (
                    <span className="flex items-center gap-1 bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium ml-auto">
                      <CheckCircle size={12} /> {t.newsSection?.completed || "Completed"}
                    </span>
                  )}
                </div>
                <h3 className="font-heading font-semibold text-foreground mb-2">{n.title}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">{n.desc}</p>
                <div className="mt-3 text-xs text-accent font-medium hover:underline">
                  {t.viewDetails || "View Details →"}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Popup Modal */}
      {selectedNews && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-gradient-to-r from-blue-600 to-green-600 p-4 text-white flex justify-between items-center">
              <h3 className="font-heading font-bold text-lg">{selectedNews.title}</h3>
              <button 
                onClick={() => setSelectedNews(null)}
                className="hover:bg-white/20 p-1 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wider font-semibold">
                    <Calendar size={14} /> {t.language === "Language" ? "Date" : (t.language === "भाषा" ? "तारीख" : "दिनांक")}
                  </div>
                  <p className="text-sm font-medium text-gray-900">{selectedNews.date}</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wider font-semibold">
                    <Clock size={14} /> {t.newsSection?.time || "Time"}
                  </div>
                  <p className="text-sm font-medium text-gray-900">{selectedNews.time}</p>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wider font-semibold">
                  <MapPin size={14} /> {t.newsSection?.location || "Location"}
                </div>
                <p className="text-sm font-medium text-gray-900">{selectedNews.location}</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wider font-semibold">
                  <User size={14} /> {t.newsSection?.conductedBy || "Conducted By"}
                </div>
                <p className="text-sm font-medium text-gray-900">{selectedNews.conductedBy}</p>
              </div>

              <div className="pt-2">
                <div className="text-gray-500 text-xs uppercase tracking-wider font-semibold mb-1">
                  {t.newsSection?.descTitle || "Description"}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed">{selectedNews.desc}</p>
              </div>

              {isPastDate(selectedNews.date) && (
                <div className="bg-green-50 border border-green-100 rounded-lg p-3 flex items-center gap-2 text-green-700 text-sm">
                  <CheckCircle size={18} />
                  <span>{t.newsSection?.meetingCompleted || "This event has completed."}</span>
                </div>
              )}

              <button 
                onClick={() => setSelectedNews(null)}
                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2.5 rounded-lg transition-colors mt-2"
              >
                {t.newsSection?.close || "Close"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default NewsSection;
