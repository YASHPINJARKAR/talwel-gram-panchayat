import { useState } from "react";
import { MapPin, Shield, Trash2, Droplets, Building2, FileText, X, Info, CheckCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface MarkerPoint {
  id: string;
  category: "panchayat" | "cctv" | "dustbin" | "watertank";
  top: string;
  left: string;
  labelKey: string;
  status: string;
  statusMr: string;
  statusHi: string;
}

const MapSection = () => {
  const { t } = useLanguage();
  const [selectedPoint, setSelectedPoint] = useState<null | {
    id: string;
    category: string;
    label: string;
    status: string;
  }>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = [
    { id: "panchayat", icon: FileText, label: "Property Certificate", subtitle: "Tap to filter map", color: "bg-blue-600", border: "border-blue-300" },
    { id: "cctv", icon: Shield, label: "CCTV Dashboard", subtitle: "Tap to filter map", color: "bg-orange-500", border: "border-orange-300" },
    { id: "dustbin", icon: Trash2, label: "Waste Management", subtitle: "Tap to filter map", color: "bg-green-600", border: "border-green-300" },
    { id: "watertank", icon: Droplets, label: "Water Tank Timing", subtitle: "Tap to filter map", color: "bg-cyan-500", border: "border-cyan-300" },
  ];

  const markerPoints: MarkerPoint[] = [
    { id: "gp1", category: "panchayat", top: "25%", left: "32%", labelKey: "gpOffice1", status: "Active (09:00 AM - 06:00 PM)", statusMr: "सुरू (सकाळी ०९:०० ते संध्याकाळी ०६:००)", statusHi: "सक्रिय (सुबह 09:00 - शाम 06:00)" },
    { id: "gp2", category: "panchayat", top: "45%", left: "42%", labelKey: "gpOffice2", status: "Active (09:00 AM - 06:00 PM)", statusMr: "सुरू (सकाळी ०९:०० ते संध्याकाळी ०६:००)", statusHi: "सक्रिय (सुबह 09:00 - शाम 06:00)" },
    
    { id: "cctv1", category: "cctv", top: "16%", left: "62%", labelKey: "cctv1", status: "Online (24x7)", statusMr: "सुरू (२४x७)", statusHi: "सक्रिय (24x7)" },
    { id: "cctv2", category: "cctv", top: "66%", left: "28%", labelKey: "cctv2", status: "Online (24x7)", statusMr: "सुरू (२४x७)", statusHi: "सक्रिय (24x7)" },
    
    { id: "dustbin1", category: "dustbin", top: "52%", left: "70%", labelKey: "dustbin1", status: "Empty - Next Clearance: Tomorrow", statusMr: "रिकामी - पुढील साफसफाई: उद्या", statusHi: "खाली - अगला सफाई चक्र: कल" },
    { id: "dustbin2", category: "dustbin", top: "78%", left: "18%", labelKey: "dustbin2", status: "Under Monitoring (Smart Load Cell)", statusMr: "निरीक्षणाखाली (स्मार्ट सेन्सर)", statusHi: "निगरानी के तहत (स्मार्ट सेंसर)" },
    
    { id: "water1", category: "watertank", top: "32%", left: "76%", labelKey: "watertank1", status: "Capacity: 50,000L (Level: 85%)", statusMr: "क्षमता: ५०,००० लि. (पातळी: ८५%)", statusHi: "क्षमता: 50,000L (स्तर: 85%)" },
    { id: "water2", category: "watertank", top: "72%", left: "54%", labelKey: "watertank2", status: "Active Water Dispensation", statusMr: "सुरू (पिण्याचे पाणी उपलब्ध)", statusHi: "सक्रिय (पेयजल उपलब्ध)" },
  ];

  const handleMarkerClick = (point: MarkerPoint) => {
    let localizedLabel = "";
    if (t.mapSection?.points) {
      localizedLabel = (t.mapSection.points as any)[point.labelKey] || point.labelKey;
    } else {
      localizedLabel = point.labelKey;
    }

    let status = point.status;
    if (t.language === "mr") status = point.statusMr;
    if (t.language === "hi") status = point.statusHi;

    setSelectedPoint({
      id: point.id,
      category: point.category,
      label: localizedLabel,
      status: status
    });
  };

  const getCategoryColor = (catId: string) => {
    return categories.find(c => c.id === catId)?.color || "bg-accent";
  };

  const getCategoryIcon = (catId: string) => {
    const IconComponent = categories.find(c => c.id === catId)?.icon;
    return IconComponent ? <IconComponent size={16} /> : null;
  };

  const filteredPoints = activeCategory 
    ? markerPoints.filter(p => p.category === activeCategory)
    : markerPoints;

  return (
    <section id="map" className="py-16 bg-white">
      <div className="container px-4">
        <h2 className="text-3xl font-heading font-bold text-center mb-4 text-foreground">
          {t.mapTitle}
        </h2>
        <p className="text-center text-muted-foreground mb-10 max-w-2xl mx-auto">
          {t.mapSection?.subtitle || "Explore the locations of important services and infrastructure in Talwel Village"}
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Legend / Info */}
          <div className="lg:col-span-1 space-y-4">
            <h3 className="font-heading font-bold text-lg mb-4 flex items-center gap-2">
              <MapPin className="text-accent" /> {t.mapSection?.smartMarkers || "Smart Markers"}
            </h3>
            
            <div className="space-y-3">
              {categories.map((item) => (
                <button 
                  key={item.id} 
                  onClick={() => setActiveCategory(activeCategory === item.id ? null : item.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg border text-left transition-all ${
                    activeCategory === item.id 
                      ? "bg-accent/10 border-accent shadow-sm" 
                      : "border-gray-100 hover:bg-gray-50"
                  }`}
                >
                  <div className={`w-9 h-9 rounded-full ${item.color} flex items-center justify-center text-white shrink-0 shadow-sm`}>
                    <item.icon size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-sm font-semibold text-gray-700 block truncate">{item.label}</span>
                    <span className="text-[10px] text-gray-400 font-medium">
                      {activeCategory === item.id ? "Filtering active (Tap to clear)" : item.subtitle}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Map Visual */}
          <div className="lg:col-span-3 space-y-4">
            <div className="relative w-full rounded-2xl overflow-hidden border-4 border-gray-100 shadow-xl bg-gray-100 select-none" style={{ height: "500px" }}>
              {/* Google Maps Iframe — Talwel Village (Chandurbazar, Amravati) */}
              <iframe
                title="Talwel Village Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14876.54921677353!2d77.6256981!3d21.2464197!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd6c4e095b552d3%3A0x633519c5c24e68e4!2sTalvel%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1718533600000!5m2!1sen!2sin"
                className="w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Absolute Positioned Markers overlaid on Map */}
              {filteredPoints.map((point) => {
                const color = getCategoryColor(point.category);
                const isSelected = selectedPoint?.id === point.id;
                
                return (
                  <button
                    key={point.id}
                    onClick={() => handleMarkerClick(point)}
                    style={{ top: point.top, left: point.left }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-9 rounded-full text-white shadow-lg cursor-pointer transform hover:scale-125 transition-all duration-200 border-2 border-white ${color} ${
                      isSelected ? "ring-4 ring-accent ring-offset-2 scale-125 z-30" : "z-20"
                    }`}
                  >
                    {getCategoryIcon(point.category)}
                    {isSelected && (
                      <span className="absolute inset-0 rounded-full bg-white opacity-40 animate-ping pointer-events-none" />
                    )}
                  </button>
                );
              })}

              {/* Popup Overlay directly on Map */}
              {selectedPoint && (
                <div className="absolute bottom-4 left-4 right-4 md:right-auto md:w-80 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-2xl border border-gray-200 z-40 animate-in slide-in-from-bottom-4 duration-200">
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex items-start gap-3">
                      <div className={`w-9 h-9 rounded-full ${getCategoryColor(selectedPoint.category)} flex items-center justify-center text-white shrink-0`}>
                        {getCategoryIcon(selectedPoint.category)}
                      </div>
                      <div>
                        <h4 className="font-heading font-bold text-sm text-gray-900 leading-snug">{selectedPoint.label}</h4>
                        <p className="text-xs text-gray-500 font-semibold mt-0.5 uppercase tracking-wide">
                          {categories.find(c => c.id === selectedPoint.category)?.label}
                        </p>
                      </div>
                    </div>
                    <button 
                      onClick={() => setSelectedPoint(null)}
                      className="text-gray-400 hover:text-gray-600 p-0.5 rounded-full hover:bg-gray-100 transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>
                  <div className="mt-3 bg-gray-50 rounded-lg p-2.5 flex items-center gap-2 border border-gray-100">
                    <CheckCircle className="text-green-500 shrink-0" size={14} />
                    <span className="text-xs font-semibold text-gray-700">{selectedPoint.status}</span>
                  </div>
                </div>
              )}

              {/* Location Badge */}
              <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-3 py-1.5 rounded-full text-xs font-bold shadow-md border border-gray-100 flex items-center gap-1.5 text-gray-800 z-20">
                <Info size={13} className="text-accent" />
                <span>Talwel, Achalpur, Maharashtra</span>
              </div>
            </div>

            {/* Clear Filter Indicator */}
            {activeCategory && (
              <div className="flex justify-center">
                <button 
                  onClick={() => setActiveCategory(null)}
                  className="bg-accent/15 hover:bg-accent/25 text-accent text-xs font-bold px-4 py-2 rounded-full transition-colors flex items-center gap-1.5 border border-accent/20"
                >
                  <X size={12} /> {t.language === "Language" ? "Clear Filters" : "फिल्टर रद्द करा"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
