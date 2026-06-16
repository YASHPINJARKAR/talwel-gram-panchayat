import { useState } from "react";
import { 
  FileText, Heart, Wallet, Home, CreditCard, Droplets, 
  X, CheckCircle, Phone, Loader2, Shield 
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const ServicesSection = () => {
  const { t } = useLanguage();

  const servicesList = [
    { id: "birth", icon: FileText, title: t.services.birth.title, desc: t.services.birth.desc },
    { id: "death", icon: Heart, title: t.services.death.title, desc: t.services.death.desc },
    { id: "income", icon: Wallet, title: t.services.income.title, desc: t.services.income.desc },
    { id: "residence", icon: Home, title: t.services.residence.title, desc: t.services.residence.desc },
    { id: "marriage", icon: CreditCard, title: t.services.marriage.title, desc: t.services.marriage.desc },
    { id: "water", icon: Droplets, title: t.services.water.title, desc: t.services.water.desc },
    { id: "caste", icon: FileText, title: t.services.caste?.title || "Caste Certificate", desc: t.services.caste?.desc || "Apply for official caste certificate online" },
    { id: "propertyCard", icon: Home, title: t.services.propertyCard?.title || "Property Card", desc: t.services.propertyCard?.desc || "Apply for property card and land records" },
    { id: "noc", icon: FileText, title: t.services.noc?.title || "NOC Certificate", desc: t.services.noc?.desc || "Apply for No Objection Certificate online" },
  ];
  const [selectedService, setSelectedService] = useState<null | typeof servicesList[0]>(null);
  const [formStep, setFormStep] = useState(1); // 1: Info, 2: Payment, 3: Success
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    address: "",
    utrNumber: "",
  });

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formStep === 1) {
      setFormStep(2);
      return;
    }

    setLoading(true);
    try {
      // 1. Create order on the backend
      const orderRes = await fetch("http://localhost:5000/api/payments/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: 1, // INR 1
          receipt: `rcpt_srv_${Date.now()}`
        }),
      });
      
      const orderData = await orderRes.json();
      if (!orderData.success) {
        alert("Failed to initiate payment. Please try again.");
        setLoading(false);
        return;
      }

      const { orderId } = orderData;

      // 2. Configure Razorpay options
      const options = {
        key: "rzp_test_STWlHOWr2gQf1F",
        amount: 100, // Amount in paise
        currency: "INR",
        name: "Smart Grampanchayat Talwel",
        description: `Fee for ${selectedService?.title}`,
        image: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
        order_id: orderId,
        handler: async function (response: any) {
          try {
            setLoading(true);
            // 3. Verify Payment Signature
            const verifyRes = await fetch("http://localhost:5000/api/payments/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const verifyData = await verifyRes.json();
            if (verifyData.success) {
              // 4. Save to MongoDB
              const res = await fetch("http://localhost:5000/api/applications/apply", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  ...formData,
                  serviceType: selectedService?.title,
                  paymentAmount: 1,
                  paymentId: response.razorpay_payment_id,
                  utrNumber: response.razorpay_payment_id,
                }),
              });
              const data = await res.json();
              if (data.success) {
                setFormStep(3);
              } else {
                alert("Payment verified but record saving failed. Please contact admin.");
              }
            } else {
              alert("Payment verification failed.");
            }
          } catch (err) {
            console.error(err);
            alert("Error verifying payment.");
          } finally {
            setLoading(false);
          }
        },
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.mobile,
        },
        notes: {
          address: formData.address,
        },
        theme: {
          color: "#2563EB",
        },
        modal: {
          ondismiss: function () {
            setLoading(false);
          },
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.on('payment.failed', function (response: any) {
        alert(`Payment failed: ${response.error.description}`);
        setLoading(false);
      });
      rzp.open();
    } catch (err) {
      console.error(err);
      alert("Cannot connect to server. Make sure the backend is running.");
      setLoading(false);
    }
  };

  const cleanMobileNumber = (number: string) => {
    const cleaned = number.replace(/\D/g, "");
    return cleaned.length === 10 ? `91${cleaned}` : cleaned;
  };

  const closeModal = () => {
    setSelectedService(null);
    setFormStep(1);
    setFormData({ name: "", mobile: "", email: "", address: "", utrNumber: "" });
  };

  return (
    <section id="services" className="py-16 bg-card">
      <div className="container">
        <h2 className="text-3xl font-heading font-bold text-center mb-10 text-foreground">{t.servicesTitle}</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {servicesList.map((s) => (
            <div key={s.id} className="bg-card border border-border rounded-lg p-6 hover:shadow-md hover:-translate-y-1 transition-all duration-200">
              <div className="w-12 h-12 rounded-md gradient-blue flex items-center justify-center mb-4">
                <s.icon className="text-accent-foreground" size={22} />
              </div>
              <h3 className="font-heading font-semibold text-foreground mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{s.desc}</p>
              <button 
                onClick={() => setSelectedService(s)}
                className="gradient-green text-secondary-foreground px-4 py-2 rounded-md text-sm font-medium hover:opacity-90 transition-opacity"
              >
                {t.applyNow}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Overlay */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-gradient-to-r from-blue-600 to-green-600 p-4 text-white flex justify-between items-center">
              <h3 className="font-heading font-bold text-lg">Application: {selectedService.title}</h3>
              <button onClick={closeModal} className="hover:bg-white/20 p-1 rounded-full transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              {formStep === 3 ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle size={40} />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900">Submitted Successfully!</h4>
                  <p className="text-sm text-gray-600">Your application for {selectedService.title} has been received. Click below to get confirmation on WhatsApp.</p>
                  
                  <div className="space-y-3 pt-2">
                    <button 
                      onClick={() => {
                        const msg = `Namaskar, my service request for ${selectedService?.title} has been submitted at Smart Grampanchayat. Payment Success: ₹1. Registration Done.`;
                        window.open(`https://wa.me/${cleanMobileNumber(formData.mobile)}?text=${encodeURIComponent(msg)}`, "_blank");
                      }}
                      className="w-full gradient-green text-secondary-foreground py-3 rounded-lg font-bold flex items-center justify-center gap-2 shadow-md hover:opacity-90"
                    >
                      <Phone size={18} /> Confirm on WhatsApp
                    </button>
                    
                    <button onClick={closeModal} className="w-full bg-gray-100 text-gray-600 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
                      Back to Services
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleApply} className="space-y-4">
                  {formStep === 1 ? (
                    <>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase">Full Name</label>
                        <input 
                          required 
                          type="text" 
                          placeholder="Your full name"
                          className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase">Mobile Number</label>
                        <input 
                          required 
                          type="tel" 
                          placeholder="10-digit mobile number"
                          className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                          value={formData.mobile}
                          onChange={(e) => setFormData({...formData, mobile: e.target.value})}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase">Email Address</label>
                        <input 
                          required 
                          type="email" 
                          placeholder="yourname@gmail.com"
                          className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent" 
                          value={formData.email}
                          onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase">Full Address</label>
                        <textarea 
                          required 
                          placeholder="Enter your complete address"
                          className="w-full border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent min-h-[80px]" 
                          value={formData.address}
                          onChange={(e) => setFormData({...formData, address: e.target.value})}
                        />
                      </div>
                      <button type="submit" className="w-full gradient-blue text-white py-2.5 rounded-lg font-semibold hover:opacity-90 transition-opacity">
                        Proceed to Payment (₹1)
                      </button>
                    </>
                  ) : (
                    <div className="space-y-4">
                      <div className="bg-blue-50 rounded-lg p-6 text-center border border-blue-100">
                        <p className="text-sm font-bold text-blue-900 uppercase tracking-wide">Application Fee</p>
                        <h3 className="text-4xl font-black text-blue-600 my-2">₹1</h3>
                        <p className="text-[10px] text-blue-500">Official processing fee for {selectedService.title}</p>
                      </div>

                      <div className="bg-green-50 rounded-lg p-3 border border-green-100 flex items-center gap-2">
                        <Shield size={16} className="text-green-600 shrink-0" />
                        <p className="text-xs text-green-700 font-medium">Secure payment — your data is encrypted and safe</p>
                      </div>

                      <button 
                        type="submit"
                        disabled={loading}
                        className="w-full bg-blue-600 text-white py-4 rounded-lg font-bold hover:bg-blue-700 transition-all shadow-lg flex items-center justify-center gap-2 group"
                      >
                        {loading ? <Loader2 className="animate-spin" size={20} /> : (
                          <>
                            Pay ₹1 & Submit Application
                            <span className="group-hover:translate-x-1 transition-transform">→</span>
                          </>
                        )}
                      </button>
                      <p className="text-[10px] text-center text-gray-400 font-medium">
                        * Official receipt will be sent to your email after submission.
                      </p>
                      
                      <button 
                        type="button" 
                        onClick={() => setFormStep(1)}
                        className="w-full bg-gray-100 text-gray-600 py-2 rounded-lg text-xs font-bold hover:bg-gray-200 transition-colors"
                      >
                        ← Back to Details
                      </button>
                    </div>
                  )}
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ServicesSection;
