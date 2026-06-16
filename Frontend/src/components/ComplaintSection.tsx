import { useState } from "react";
import { CheckCircle, Search, MessageSquare, Phone, User, AlertCircle, Loader2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const ComplaintSection = () => {
  const { t } = useLanguage();
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [trackMode, setTrackMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    description: "",
    image: null as File | null,
  });
  const [trackIdInput, setTrackIdInput] = useState("");
  const [trackResult, setTrackResult] = useState<string | null>(null);

  const cleanMobileNumber = (number: string) => {
    const cleaned = number.replace(/\D/g, "");
    return cleaned.length === 10 ? `91${cleaned}` : cleaned;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    data.append("name", formData.name);
    data.append("mobile", formData.mobile);
    data.append("email", formData.email);
    data.append("description", formData.description);
    if (formData.image) {
      data.append("attachments", formData.image);
    }

    try {
      const response = await fetch("http://localhost:5000/api/complaints/submit", {
        method: "POST",
        body: data,
      });

      const result = await response.json();
      if (result.success) {
        setSubmittedId(result.trackingId);
      } else {
        alert("Failed to submit complaint.");
      }
    } catch (err) {
      console.error(err);
      alert("Error connecting to server.");
    } finally {
      setLoading(false);
    }
  };

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackIdInput.trim()) return;
    
    setLoading(true);
    // Simulation: Any ID starting with GP-2026 is "In Progress"
    setTimeout(() => {
      if (trackIdInput.toUpperCase().startsWith("GP-2026")) {
        setTrackResult("Status: In Progress. Your complaint has been received and assigned to the relevant department.");
      } else {
        setTrackResult("Status: Invalid ID or Complaint Not Found. Please check your tracking number.");
      }
      setLoading(false);
    }, 1000);
  };

  const resetForm = () => {
    setSubmittedId(null);
    setFormData({ name: "", mobile: "", email: "", description: "", image: null });
  };

  return (
    <section id="complaint" className="py-16 section-alt">
      <div className="container max-w-xl">
        <h2 className="text-3xl font-heading font-bold text-center mb-10 text-foreground">{t.complaintTitle}</h2>

        <div className="flex gap-2 justify-center mb-6">
          <button 
            onClick={() => { setTrackMode(false); setTrackResult(null); }} 
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm ${!trackMode ? "bg-blue-600 text-white" : "bg-white text-gray-600 border"}`}
          >
            Submit New
          </button>
          <button 
            onClick={() => setTrackMode(true)} 
            className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-sm ${trackMode ? "bg-blue-600 text-white" : "bg-white text-gray-600 border"}`}
          >
            <span className="flex items-center gap-1"><Search size={14} /> {t.complaintTrack}</span>
          </button>
        </div>

        {trackMode ? (
          <div className="bg-white border rounded-xl p-8 shadow-lg space-y-6 animate-in slide-in-from-bottom-4 duration-300">
            <div className="text-center space-y-2">
              <h3 className="font-heading font-bold text-xl">Track Your Complaint</h3>
              <p className="text-sm text-gray-500">Enter your unique tracking ID to see the current status</p>
            </div>
            
            <form onSubmit={handleTrack} className="space-y-4">
              <div className="relative">
                <input 
                  type="text" 
                  value={trackIdInput}
                  onChange={(e) => setTrackIdInput(e.target.value)}
                  placeholder="e.g. GP-2026-A1B2" 
                  className="w-full border-2 border-gray-100 rounded-lg pl-10 pr-4 py-3 text-sm focus:border-blue-500 outline-none transition-colors" 
                />
                <Search className="absolute left-3 top-3.5 text-gray-400" size={18} />
              </div>
              <button 
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-colors shadow-md flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : "Check Status"}
              </button>
            </form>

            {trackResult && (
              <div className={`p-4 rounded-lg flex gap-3 border ${trackResult.includes("Invalid") ? "bg-red-50 border-red-100 text-red-700" : "bg-blue-50 border-blue-100 text-blue-700"}`}>
                <AlertCircle className="shrink-0" size={20} />
                <p className="text-sm font-medium">{trackResult}</p>
              </div>
            )}
          </div>
        ) : submittedId ? (
          <div className="bg-white border-2 border-green-100 rounded-xl p-10 text-center shadow-xl animate-in zoom-in duration-300">
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={48} />
            </div>
            <h3 className="font-heading font-bold text-2xl text-gray-900 mb-2">{t.complaintSuccess}</h3>
            <p className="text-gray-600 mb-6">Your complaint has been successfully registered. Please click below to send a copy to your WhatsApp.</p>
            
            <div className="bg-gray-50 rounded-lg p-6 border border-dashed border-gray-300 mb-6">
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Your Tracking ID</p>
              <p className="text-3xl font-mono font-black text-blue-600">{submittedId}</p>
              <p className="text-[10px] text-gray-500 mt-2 italic">Please save this ID. A copy has been sent to your email.</p>
            </div>

            <div className="space-y-3">
              <button 
                onClick={() => {
                  const msg = `Namaskar, my complaint has been registered at Smart Grampanchayat. Tracking ID: ${submittedId}`;
                  window.open(`https://wa.me/${cleanMobileNumber(formData.mobile)}?text=${encodeURIComponent(msg)}`, "_blank");
                }}
                className="w-full gradient-green text-secondary-foreground py-3.5 rounded-lg font-bold flex items-center justify-center gap-2 shadow-lg hover:opacity-90 transition-all"
              >
                <Phone size={20} /> Send WhatsApp Confirmation
              </button>
              
              <button 
                onClick={resetForm} 
                className="w-full bg-gray-100 text-gray-600 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
              >
                Back to Complaint Desk
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="bg-white border rounded-xl p-8 shadow-lg space-y-5 animate-in slide-in-from-bottom-4 duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase flex items-center gap-1">
                  <User size={12} /> {t.complaintName}
                </label>
                <input 
                  required 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Full Name"
                  className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" 
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase flex items-center gap-1">
                  <Phone size={12} /> {t.complaintMobile}
                </label>
                <input 
                  required 
                  type="tel" 
                  value={formData.mobile}
                  onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                  placeholder="Mobile Number"
                  className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" 
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase flex items-center gap-1">
                <MessageSquare size={12} /> Email Address (For notifications)
              </label>
              <input 
                required 
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                placeholder="yourname@gmail.com"
                className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none" 
              />
            </div>
            
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase flex items-center gap-1">
                <MessageSquare size={12} /> Complaint Description
              </label>
              <textarea 
                required 
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder="Details of your concern..."
                className="w-full border border-gray-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-colors"
              ></textarea>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase flex items-center gap-1">
                📸 Attach Photo (Optional)
              </label>
              <div className="flex items-center gap-4 p-4 border-2 border-dashed border-gray-100 rounded-xl bg-gray-50/50">
                <input 
                  type="file" 
                  id="complaint-image"
                  accept="image/*"
                  onChange={(e) => setFormData({...formData, image: e.target.files?.[0] || null})}
                  className="hidden"
                />
                <label 
                  htmlFor="complaint-image"
                  className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-700 cursor-pointer hover:bg-gray-50 transition-colors shadow-sm"
                >
                  {formData.image ? "Change Photo" : "Upload Photo"}
                </label>
                <div className="flex-1">
                  <p className="text-[10px] text-gray-500">
                    {formData.image ? `Selected: ${formData.image.name}` : "Max size 5MB. JPG, PNG formats supported."}
                  </p>
                </div>
                {formData.image && (
                  <button 
                    type="button"
                    onClick={() => setFormData({...formData, image: null})}
                    className="text-red-500 hover:text-red-600 font-bold text-xs"
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-4 rounded-lg font-bold hover:bg-blue-700 transition-all shadow-lg flex items-center justify-center gap-2 group"
            >
              {loading ? <Loader2 className="animate-spin" size={20} /> : (
                <>
                  {t.complaintSubmit}
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </section>
  );
};

export default ComplaintSection;
