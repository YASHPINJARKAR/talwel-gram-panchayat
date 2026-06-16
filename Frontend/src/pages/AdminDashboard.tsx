import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  Users, CreditCard, FileText, CheckCircle, AlertCircle, 
  MessageSquare, LogOut, ArrowRight, Search, PlusCircle, 
  Loader2, Check, X, ShieldAlert, Calendar, RefreshCw
} from "lucide-react";
import logo from "@/assets/logo.png";

interface UserItem {
  _id: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  village: string;
  createdAt: string;
}

interface PaymentItem {
  id: string;
  type: string;
  detail: string;
  payer: string;
  phone: string;
  email: string;
  amount: number;
  transactionId: string;
  date: string;
}

interface ServiceItem {
  _id: string;
  serviceType: string;
  applicantName: string;
  phone: string;
  email: string;
  address: string;
  status: string;
  paymentStatus: boolean;
  paymentId: string;
  amount: number;
  applicationId: string;
  createdAt: string;
}

interface TaxItem {
  _id: string;
  taxType: string;
  ownerName: string;
  propertyId: string;
  propertyAddress: string;
  amount: number;
  transactionId: string;
  status: string;
  paymentDate: string;
  createdAt: string;
}

interface ComplaintItem {
  _id: string;
  name: string;
  mobile: string;
  email: string;
  description: string;
  trackingId: string;
  status: string;
  issueType: string;
  images: string[];
  remarks: Array<{ text: string; by: string; date: string }>;
  createdAt: string;
}

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [adminUser, setAdminUser] = useState<any>(null);
  const [token, setToken] = useState<string>("");
  const [activeTab, setActiveTab] = useState("overview");

  // Data states
  const [users, setUsers] = useState<UserItem[]>([]);
  const [payments, setPayments] = useState<PaymentItem[]>([]);
  const [services, setServices] = useState<ServiceItem[]>([]);
  const [taxes, setTaxes] = useState<TaxItem[]>([]);
  const [complaints, setComplaints] = useState<ComplaintItem[]>([]);

  // Loading/Error states
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [error, setError] = useState("");

  // Complaint specific states
  const [trackIdInput, setTrackIdInput] = useState("");
  const [trackedComplaint, setTrackedComplaint] = useState<ComplaintItem | null>(null);
  const [trackError, setTrackError] = useState("");
  const [newRemarkText, setNewRemarkText] = useState("");

  // New Complaint Form on behalf of citizen
  const [showNewComplaintForm, setShowNewComplaintForm] = useState(false);
  const [complaintForm, setComplaintForm] = useState({
    name: "",
    mobile: "",
    email: "",
    description: "",
    issueType: "Road Damage"
  });

  // Verify Admin Access
  useEffect(() => {
    const storedToken = localStorage.getItem("adminToken") || sessionStorage.getItem("adminToken");
    const storedUser = localStorage.getItem("adminUser") || sessionStorage.getItem("adminUser");

    if (!storedToken || !storedUser) {
      navigate("/admin");
      return;
    }

    const userObj = JSON.parse(storedUser);
    if (userObj.role !== "admin" && userObj.role !== "creator") {
      navigate("/admin");
      return;
    }

    setToken(storedToken);
    setAdminUser(userObj);
    fetchDashboardData(storedToken);
  }, [navigate]);

  const fetchDashboardData = async (jwtToken: string) => {
    setLoading(true);
    setError("");
    try {
      const headers = { Authorization: `Bearer ${jwtToken}` };

      // Fetch users
      const resUsers = await fetch("http://localhost:5000/api/auth/users", { headers });
      const dataUsers = await resUsers.json();

      // Fetch payments
      const resPayments = await fetch("http://localhost:5000/api/payments", { headers });
      const dataPayments = await resPayments.json();

      // Fetch services
      const resServices = await fetch("http://localhost:5000/api/services", { headers });
      const dataServices = await resServices.json();

      // Fetch taxes
      const resTaxes = await fetch("http://localhost:5000/api/taxes", { headers });
      const dataTaxes = await resTaxes.json();

      // Fetch complaints
      const resComplaints = await fetch("http://localhost:5000/api/complaints", { headers });
      const dataComplaints = await resComplaints.json();

      if (dataUsers.success) setUsers(dataUsers.users);
      if (dataPayments.success) setPayments(dataPayments.payments);
      if (dataServices.success) setServices(dataServices.services);
      if (dataTaxes.success) setTaxes(dataTaxes.taxes);
      if (dataComplaints.success) setComplaints(dataComplaints.complaints);

    } catch (err) {
      console.error(err);
      setError("Failed to fetch dashboard records. Please verify the backend is running.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
    sessionStorage.removeItem("adminToken");
    sessionStorage.removeItem("adminUser");
    navigate("/admin");
  };

  // Update Service Status
  const handleUpdateServiceStatus = async (id: string, newStatus: string) => {
    setUpdating(id);
    try {
      const res = await fetch(`http://localhost:5000/api/services/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus })
      });
      const data = await res.json();
      if (data.success) {
        setServices(services.map(s => s._id === id ? { ...s, status: newStatus } : s));
      } else {
        alert("Failed to update status");
      }
    } catch (err) {
      console.error(err);
      alert("Error contacting server");
    } finally {
      setUpdating(null);
    }
  };

  // Update Complaint Status & Remarks
  const handleUpdateComplaint = async (id: string, newStatus: string, remark?: string) => {
    setUpdating(id);
    try {
      const payload: any = { status: newStatus };
      if (remark) payload.remarks = remark;

      const res = await fetch(`http://localhost:5000/api/complaints/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (data.success) {
        setComplaints(complaints.map(c => c._id === id ? data.complaint : c));
        if (trackedComplaint && trackedComplaint._id === id) {
          setTrackedComplaint(data.complaint);
        }
        setNewRemarkText("");
      } else {
        alert("Failed to update complaint");
      }
    } catch (err) {
      console.error(err);
      alert("Error contacting server");
    } finally {
      setUpdating(null);
    }
  };

  // Submit Complaint on behalf of citizen
  const handleCreateComplaint = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/api/complaints/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(complaintForm),
      });
      const result = await response.json();
      if (result.success) {
        alert(`Complaint registered! Tracking ID: ${result.trackingId}`);
        setShowNewComplaintForm(false);
        setComplaintForm({ name: "", mobile: "", email: "", description: "", issueType: "Road Damage" });
        fetchDashboardData(token); // refresh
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

  // Track complaint status manually by ID
  const handleTrackComplaint = async (e: React.FormEvent) => {
    e.preventDefault();
    setTrackError("");
    setTrackedComplaint(null);
    if (!trackIdInput.trim()) return;

    try {
      const res = await fetch(`http://localhost:5000/api/complaints/track/${trackIdInput.trim()}`);
      const data = await res.json();
      if (data.success && data.complaint) {
        setTrackedComplaint(data.complaint);
      } else {
        setTrackError("Complaint tracking ID not found.");
      }
    } catch (err) {
      setTrackError("Error contacting server.");
    }
  };

  // Calculate stats
  const totalRevenue = payments.reduce((acc, p) => acc + (p.amount || 0), 0);
  const pendingServices = services.filter(s => s.status === "pending").length;
  const pendingComplaints = complaints.filter(c => c.status === "pending").length;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
      {/* Header Bar */}
      <header className="bg-slate-950 border-b border-slate-800 px-6 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Logo" className="h-10 w-10 rounded-full border border-slate-700 bg-white p-0.5" />
          <div>
            <h1 className="text-lg font-bold font-heading text-white">Talwel Gram Panchayat</h1>
            <p className="text-xs text-slate-400 font-semibold tracking-wider uppercase">Administrative Portal</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-sm font-semibold text-white">{adminUser?.name}</span>
            <span className="text-xs text-slate-400 font-medium">{adminUser?.email}</span>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-1.5 bg-red-950/40 hover:bg-red-900/40 text-red-400 hover:text-red-300 border border-red-900/60 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
          >
            <LogOut size={14} />
            <span>Logout</span>
          </button>
        </div>
      </header>

      {/* Main Panel Content */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Navigation Sidebar */}
        <aside className="w-full md:w-64 bg-slate-950/50 border-r border-slate-800 p-4 flex flex-col gap-2 shrink-0">
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-3 mb-2">Sections</p>
          
          {[
            { id: "overview", label: "Dashboard Overview", icon: Calendar },
            { id: "users", label: "Users Registry", icon: Users },
            { id: "payments", label: "Payments Registry", icon: CreditCard },
            { id: "services", label: "Online Citizen Services", icon: FileText },
            { id: "taxes", label: "Online Tax System", icon: CreditCard },
            { id: "complaints", label: "Online Complaint System", icon: MessageSquare }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setError(""); }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                activeTab === tab.id 
                  ? "bg-blue-600 text-white shadow-lg" 
                  : "text-slate-400 hover:bg-slate-850 hover:text-white"
              }`}
            >
              <tab.icon size={16} />
              <span>{tab.label}</span>
            </button>
          ))}
          
          <div className="mt-auto pt-6 border-t border-slate-800/60 px-3">
            <div className="bg-slate-900/60 rounded-lg p-3 border border-slate-800 text-[11px] text-slate-400 leading-relaxed">
              <span className="font-bold text-slate-300 block mb-1">Server Connection</span>
              API Status: <span className="text-green-500 font-bold">Online</span><br />
              Secure Token: <span className="font-mono text-slate-500">Verified</span>
            </div>
          </div>
        </aside>

        {/* Dynamic Detail Panel */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto max-w-7xl mx-auto w-full">
          {/* Error Banner */}
          {error && (
            <div className="mb-6 p-4 bg-red-950/40 border border-red-900/60 rounded-xl flex gap-3 text-red-300 text-sm">
              <ShieldAlert className="shrink-0 text-red-400" size={20} />
              <div>
                <p className="font-bold">Database Fetch Error</p>
                <p className="text-xs text-red-300/80 mt-0.5">{error}</p>
                <button 
                  onClick={() => fetchDashboardData(token)}
                  className="mt-2 text-xs font-bold text-red-400 hover:text-red-300 underline flex items-center gap-1"
                >
                  <RefreshCw size={12} /> Retry Connection
                </button>
              </div>
            </div>
          )}

          {loading ? (
            <div className="h-[400px] flex flex-col items-center justify-center gap-3">
              <Loader2 className="animate-spin text-blue-500" size={40} />
              <p className="text-sm font-semibold text-slate-400">Loading administrative records...</p>
            </div>
          ) : (
            <>
              {/* Tab: OVERVIEW */}
              {activeTab === "overview" && (
                <div className="space-y-8 animate-in fade-in duration-200">
                  {/* Summary Stats Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 shadow-lg relative overflow-hidden">
                      <div className="absolute top-4 right-4 text-blue-500/20"><Users size={40} /></div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Citizens</p>
                      <h3 className="text-3xl font-extrabold text-white mt-2">{users.length}</h3>
                      <p className="text-[10px] text-slate-500 font-medium mt-1">Registered accounts in database</p>
                    </div>

                    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 shadow-lg relative overflow-hidden">
                      <div className="absolute top-4 right-4 text-green-500/20"><CreditCard size={40} /></div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Collections</p>
                      <h3 className="text-3xl font-extrabold text-green-400 mt-2">₹{totalRevenue}</h3>
                      <p className="text-[10px] text-slate-500 font-medium mt-1">Processed securely via Razorpay</p>
                    </div>

                    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 shadow-lg relative overflow-hidden">
                      <div className="absolute top-4 right-4 text-amber-500/20"><FileText size={40} /></div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Service Requests</p>
                      <h3 className="text-3xl font-extrabold text-amber-400 mt-2">{pendingServices}</h3>
                      <p className="text-[10px] text-slate-500 font-medium mt-1">Pending certificate applications</p>
                    </div>

                    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 shadow-lg relative overflow-hidden">
                      <div className="absolute top-4 right-4 text-red-500/20"><MessageSquare size={40} /></div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Complaints</p>
                      <h3 className="text-3xl font-extrabold text-red-400 mt-2">{pendingComplaints}</h3>
                      <p className="text-[10px] text-slate-500 font-medium mt-1">Grievances awaiting review</p>
                    </div>
                  </div>

                  {/* Overview panels */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Recent Applications */}
                    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-lg">
                      <div className="flex justify-between items-center mb-4">
                        <h4 className="font-heading font-bold text-md text-white">Recent Service Requests</h4>
                        <button onClick={() => setActiveTab("services")} className="text-xs text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1">
                          View All <ArrowRight size={12} />
                        </button>
                      </div>
                      <div className="divide-y divide-slate-800/60">
                        {services.slice(0, 5).map(s => (
                          <div key={s._id} className="py-3 flex justify-between items-center gap-4 text-sm">
                            <div>
                              <p className="font-bold text-slate-200">{s.applicantName}</p>
                              <p className="text-xs text-slate-500">{s.serviceType.toUpperCase()} • ID: {s.applicationId}</p>
                            </div>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              s.status === "pending" ? "bg-amber-950 text-amber-400 border border-amber-900/60" :
                              s.status === "completed" || s.status === "approved" ? "bg-green-950 text-green-400 border border-green-900/60" :
                              "bg-slate-905/60 text-slate-400 border border-slate-800"
                            }`}>
                              {s.status}
                            </span>
                          </div>
                        ))}
                        {services.length === 0 && (
                          <p className="py-6 text-center text-xs text-slate-500">No recent applications registered.</p>
                        )}
                      </div>
                    </div>

                    {/* Recent Grievances */}
                    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-lg">
                      <div className="flex justify-between items-center mb-4">
                        <h4 className="font-heading font-bold text-md text-white">Recent Grievances</h4>
                        <button onClick={() => setActiveTab("complaints")} className="text-xs text-blue-400 hover:text-blue-300 font-semibold flex items-center gap-1">
                          View All <ArrowRight size={12} />
                        </button>
                      </div>
                      <div className="divide-y divide-slate-800/60">
                        {complaints.slice(0, 5).map(c => (
                          <div key={c._id} className="py-3 flex justify-between items-center gap-4 text-sm">
                            <div className="min-w-0">
                              <p className="font-bold text-slate-200 truncate">{c.name}</p>
                              <p className="text-xs text-slate-500 truncate">{c.description}</p>
                            </div>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                              c.status === "pending" ? "bg-amber-950 text-amber-400 border border-amber-900/60" :
                              c.status === "resolved" ? "bg-green-950 text-green-400 border border-green-900/60" :
                              "bg-slate-905/60 text-slate-400 border border-slate-800"
                            }`}>
                              {c.status}
                            </span>
                          </div>
                        ))}
                        {complaints.length === 0 && (
                          <p className="py-6 text-center text-xs text-slate-500">No active grievances logged.</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab: USERS DATA */}
              {activeTab === "users" && (
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-6 animate-in fade-in duration-200">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h3 className="font-heading font-bold text-lg text-white">Users Registry</h3>
                      <p className="text-xs text-slate-400 mt-0.5">List of all registered citizens and administrators</p>
                    </div>
                    <span className="bg-slate-900 border border-slate-800 px-3 py-1 rounded-lg text-xs font-bold text-slate-400">
                      Total: {users.length} Users
                    </span>
                  </div>

                  <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-900/60 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                          <th className="p-4">Name</th>
                          <th className="p-4">Email</th>
                          <th className="p-4">Phone</th>
                          <th className="p-4">Role</th>
                          <th className="p-4">Village</th>
                          <th className="p-4">Registered Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800 text-sm">
                        {users.map(u => (
                          <tr key={u._id} className="hover:bg-slate-900/30 transition-colors">
                            <td className="p-4 font-bold text-slate-200">{u.name}</td>
                            <td className="p-4 text-slate-400 font-mono text-xs">{u.email}</td>
                            <td className="p-4 text-slate-400">{u.phone || 'N/A'}</td>
                            <td className="p-4">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                u.role === "creator" ? "bg-purple-950 text-purple-400 border border-purple-900/60" :
                                u.role === "admin" ? "bg-blue-950 text-blue-400 border border-blue-900/60" :
                                "bg-slate-900 text-slate-400 border border-slate-800"
                              }`}>
                                {u.role}
                              </span>
                            </td>
                            <td className="p-4 text-slate-400">{u.village || 'Talwel'}</td>
                            <td className="p-4 text-slate-500 font-mono text-xs">
                              {new Date(u.createdAt).toLocaleDateString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Tab: PAYMENTS DATA */}
              {activeTab === "payments" && (
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-6 animate-in fade-in duration-200">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="font-heading font-bold text-lg text-white">Unified Payments Registry</h3>
                      <p className="text-xs text-slate-400 mt-0.5">Records of all successful online transactions processed via Razorpay</p>
                    </div>
                    <span className="bg-slate-900 border border-slate-800 px-3 py-1 rounded-lg text-xs font-bold text-green-400">
                      Total: ₹{totalRevenue}
                    </span>
                  </div>

                  <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-900/60 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                          <th className="p-4">Payer</th>
                          <th className="p-4">Payment Category</th>
                          <th className="p-4">Service/Tax detail</th>
                          <th className="p-4">Amount</th>
                          <th className="p-4">Transaction ID</th>
                          <th className="p-4">Payment Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800 text-sm">
                        {payments.map(p => (
                          <tr key={p.id} className="hover:bg-slate-900/30 transition-colors">
                            <td className="p-4">
                              <p className="font-bold text-slate-200">{p.payer}</p>
                              <p className="text-[10px] text-slate-500 font-mono">{p.phone}</p>
                            </td>
                            <td className="p-4">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                p.type === "Tax Payment" ? "bg-orange-950 text-orange-400 border border-orange-900/60" :
                                "bg-blue-950 text-blue-400 border border-blue-900/60"
                              }`}>
                                {p.type}
                              </span>
                            </td>
                            <td className="p-4 text-slate-300 font-semibold text-xs">{p.detail}</td>
                            <td className="p-4 font-bold text-green-400">₹{p.amount}</td>
                            <td className="p-4 font-mono text-xs text-slate-400">{p.transactionId}</td>
                            <td className="p-4 text-slate-500 font-mono text-xs">
                              {new Date(p.date).toLocaleString()}
                            </td>
                          </tr>
                        ))}
                        {payments.length === 0 && (
                          <tr>
                            <td colSpan={6} className="p-8 text-center text-slate-500 text-sm">No successful transactions found in database.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Tab: ONLINE CITIZEN SERVICES */}
              {activeTab === "services" && (
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-6 animate-in fade-in duration-200">
                  <div>
                    <h3 className="font-heading font-bold text-lg text-white">Online Citizen Services Request Panel</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Manage certificate applications and water connection requests</p>
                  </div>

                  <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-900/60 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                          <th className="p-4">Application ID</th>
                          <th className="p-4">Applicant</th>
                          <th className="p-4">Service Type</th>
                          <th className="p-4">Payment</th>
                          <th className="p-4">Status</th>
                          <th className="p-4">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800 text-sm">
                        {services.map(s => (
                          <tr key={s._id} className="hover:bg-slate-900/30 transition-colors">
                            <td className="p-4 font-mono font-bold text-xs text-blue-400">{s.applicationId}</td>
                            <td className="p-4">
                              <p className="font-bold text-slate-200">{s.applicantName}</p>
                              <p className="text-[10px] text-slate-500 font-mono">{s.phone} | {s.email || 'No Email'}</p>
                            </td>
                            <td className="p-4 text-slate-300 font-medium">{s.serviceType.toUpperCase()}</td>
                            <td className="p-4">
                              <p className="text-xs font-bold text-slate-300">₹{s.amount || 1}</p>
                              <p className="text-[9px] text-green-500 font-bold">Paid (Razorpay)</p>
                            </td>
                            <td className="p-4">
                              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                                s.status === "pending" ? "bg-amber-950 text-amber-400 border border-amber-900/60" :
                                s.status === "processing" ? "bg-blue-950 text-blue-400 border border-blue-900/60" :
                                s.status === "completed" || s.status === "approved" ? "bg-green-950 text-green-400 border border-green-900/60" :
                                "bg-red-950/40 text-red-400 border border-red-900/60"
                              }`}>
                                {s.status}
                              </span>
                            </td>
                            <td className="p-4">
                              <div className="flex gap-1.5">
                                {s.status === "pending" && (
                                  <button
                                    onClick={() => handleUpdateServiceStatus(s._id, "processing")}
                                    disabled={updating === s._id}
                                    className="bg-blue-900 hover:bg-blue-800 text-blue-100 px-2 py-1 rounded text-xs font-semibold disabled:opacity-55"
                                  >
                                    Process
                                  </button>
                                )}
                                {(s.status === "pending" || s.status === "processing") && (
                                  <>
                                    <button
                                      onClick={() => handleUpdateServiceStatus(s._id, "completed")}
                                      disabled={updating === s._id}
                                      className="bg-green-900 hover:bg-green-800 text-green-100 px-2 py-1 rounded text-xs font-semibold disabled:opacity-55"
                                    >
                                      Approve
                                    </button>
                                    <button
                                      onClick={() => handleUpdateServiceStatus(s._id, "rejected")}
                                      disabled={updating === s._id}
                                      className="bg-red-950 hover:bg-red-900 text-red-300 px-2 py-1 rounded text-xs font-semibold border border-red-900/50 disabled:opacity-55"
                                    >
                                      Reject
                                    </button>
                                  </>
                                )}
                                {(s.status === "completed" || s.status === "rejected") && (
                                  <span className="text-xs text-slate-500 font-bold italic">Archived</span>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                        {services.length === 0 && (
                          <tr>
                            <td colSpan={6} className="p-8 text-center text-slate-500 text-sm">No citizen services requests found.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Tab: ONLINE TAX SYSTEM */}
              {activeTab === "taxes" && (
                <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-6 animate-in fade-in duration-200">
                  <div>
                    <h3 className="font-heading font-bold text-lg text-white">Online Tax Payments Records</h3>
                    <p className="text-xs text-slate-400 mt-0.5">View paid house, water, property, and commercial tax transactions</p>
                  </div>

                  <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-900/60 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                          <th className="p-4">Transaction ID</th>
                          <th className="p-4">Property/Tax ID</th>
                          <th className="p-4">Payer Name</th>
                          <th className="p-4">Tax Category</th>
                          <th className="p-4">Amount</th>
                          <th className="p-4">Payment Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800 text-sm">
                        {taxes.map(t => (
                          <tr key={t._id} className="hover:bg-slate-900/30 transition-colors">
                            <td className="p-4 font-mono font-bold text-xs text-orange-400">{t.transactionId}</td>
                            <td className="p-4 font-semibold text-slate-300 font-mono text-xs">{t.propertyId}</td>
                            <td className="p-4 font-bold text-slate-200">{t.ownerName}</td>
                            <td className="p-4 text-slate-400 font-semibold text-xs">{t.taxType.toUpperCase()}</td>
                            <td className="p-4 font-bold text-green-400">₹{t.amount}</td>
                            <td className="p-4 text-slate-500 font-mono text-xs">
                              {new Date(t.paymentDate || t.createdAt).toLocaleString()}
                            </td>
                          </tr>
                        ))}
                        {taxes.length === 0 && (
                          <tr>
                            <td colSpan={6} className="p-8 text-center text-slate-500 text-sm">No online tax payments recorded in database.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Tab: ONLINE COMPLAINT SYSTEM */}
              {activeTab === "complaints" && (
                <div className="space-y-8 animate-in fade-in duration-200">
                  {/* Option Buttons */}
                  <div className="flex gap-2 justify-end">
                    <button 
                      onClick={() => setShowNewComplaintForm(!showNewComplaintForm)} 
                      className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-md flex items-center gap-1.5"
                    >
                      <PlusCircle size={14} />
                      <span>{showNewComplaintForm ? "Cancel Form" : "Submit New (On behalf of Citizen)"}</span>
                    </button>
                  </div>

                  {/* On Behalf Complaint Form */}
                  {showNewComplaintForm && (
                    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-4 animate-in slide-in-from-top-4 duration-300">
                      <h3 className="font-heading font-bold text-md text-white">Register Civic Grievance</h3>
                      <form onSubmit={handleCreateComplaint} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-400">Citizen Name</label>
                          <input 
                            required 
                            type="text" 
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500" 
                            placeholder="Enter Name"
                            value={complaintForm.name}
                            onChange={(e) => setComplaintForm({...complaintForm, name: e.target.value})}
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-400">Mobile Number</label>
                          <input 
                            required 
                            type="tel" 
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500" 
                            placeholder="Enter Mobile"
                            value={complaintForm.mobile}
                            onChange={(e) => setComplaintForm({...complaintForm, mobile: e.target.value})}
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-400">Email Address</label>
                          <input 
                            required 
                            type="email" 
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500" 
                            placeholder="Enter Email"
                            value={complaintForm.email}
                            onChange={(e) => setComplaintForm({...complaintForm, email: e.target.value})}
                          />
                        </div>
                        <div className="space-y-1">
                          <label className="text-xs font-bold text-slate-400">Issue Category</label>
                          <select 
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                            value={complaintForm.issueType}
                            onChange={(e) => setComplaintForm({...complaintForm, issueType: e.target.value})}
                          >
                            <option>Road Damage</option>
                            <option>Water Leakage</option>
                            <option>Garbage Issue</option>
                            <option>Streetlight Not Working</option>
                            <option>Water Problem</option>
                            <option>Electricity Issue</option>
                            <option>Infrastructure Issue</option>
                            <option>Other</option>
                          </select>
                        </div>
                        <div className="md:col-span-2 space-y-1">
                          <label className="text-xs font-bold text-slate-400">Description Details</label>
                          <textarea 
                            required 
                            rows={3} 
                            className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500" 
                            placeholder="State concern..."
                            value={complaintForm.description}
                            onChange={(e) => setComplaintForm({...complaintForm, description: e.target.value})}
                          />
                        </div>
                        <button type="submit" className="md:col-span-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 rounded-lg text-xs transition-colors">
                          Submit Registration
                        </button>
                      </form>
                    </div>
                  )}

                  {/* Grievance Tracking Panel */}
                  <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-6">
                    <div>
                      <h3 className="font-heading font-bold text-md text-white">Track Individual Complaint Status</h3>
                      <p className="text-xs text-slate-400 mt-0.5 font-medium">Verify grievance logs and issue tracking metrics by ID</p>
                    </div>

                    <form onSubmit={handleTrackComplaint} className="flex gap-2 max-w-md">
                      <div className="relative flex-1">
                        <input 
                          type="text" 
                          placeholder="e.g. GP-2026-A1B2" 
                          className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                          value={trackIdInput}
                          onChange={(e) => setTrackIdInput(e.target.value)}
                        />
                        <Search className="absolute left-3 top-2.5 text-slate-500" size={14} />
                      </div>
                      <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all shadow-md">
                        Track ID
                      </button>
                    </form>

                    {trackError && (
                      <div className="p-3 bg-red-950/30 border border-red-900/50 rounded-lg text-xs text-red-300">
                        {trackError}
                      </div>
                    )}

                    {trackedComplaint && (
                      <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-5 space-y-4 animate-in zoom-in-95 duration-200">
                        <div className="flex justify-between items-start border-b border-slate-800 pb-3">
                          <div>
                            <span className="text-[10px] font-bold text-blue-400 font-mono">TRACKING ID: {trackedComplaint.trackingId}</span>
                            <h4 className="font-bold text-slate-200 text-sm mt-0.5">{trackedComplaint.name}</h4>
                          </div>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                            trackedComplaint.status === "pending" ? "bg-amber-950 text-amber-400 border border-amber-900/60" :
                            trackedComplaint.status === "resolved" ? "bg-green-950 text-green-400 border border-green-900/60" :
                            "bg-slate-800 text-slate-400 border border-slate-700"
                          }`}>
                            {trackedComplaint.status}
                          </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                          <div>
                            <p className="text-slate-500 font-bold uppercase tracking-wider text-[9px]">Mobile</p>
                            <p className="text-slate-300 font-mono mt-0.5">{trackedComplaint.mobile}</p>
                          </div>
                          <div>
                            <p className="text-slate-500 font-bold uppercase tracking-wider text-[9px]">Email</p>
                            <p className="text-slate-300 font-mono mt-0.5">{trackedComplaint.email || 'N/A'}</p>
                          </div>
                        </div>

                        <div>
                          <p className="text-slate-500 font-bold uppercase tracking-wider text-[9px]">Description</p>
                          <p className="text-slate-300 mt-1 leading-relaxed text-xs">{trackedComplaint.description}</p>
                        </div>

                        {trackedComplaint.images && trackedComplaint.images.length > 0 && (
                          <div>
                            <p className="text-slate-500 font-bold uppercase tracking-wider text-[9px] mb-1">Attached Evidence</p>
                            <a 
                              href={`http://localhost:5000${trackedComplaint.images[0]}`} 
                              target="_blank" 
                              rel="noreferrer"
                              className="inline-block text-xs text-blue-400 hover:underline hover:text-blue-300 font-semibold"
                            >
                              View Uploaded Photo →
                            </a>
                          </div>
                        )}

                        <div className="border-t border-slate-800 pt-3 space-y-3">
                          <p className="text-slate-400 font-bold text-xs">Administrative Action & Remarks</p>
                          
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleUpdateComplaint(trackedComplaint._id, "resolved", "Resolved and closed by admin.")}
                              disabled={updating === trackedComplaint._id}
                              className="bg-green-900 hover:bg-green-800 text-green-100 px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1"
                            >
                              <Check size={12} /> Resolve Complaint
                            </button>
                            <button
                              onClick={() => handleUpdateComplaint(trackedComplaint._id, "rejected", "Rejected by admin review.")}
                              disabled={updating === trackedComplaint._id}
                              className="bg-red-950 hover:bg-red-900 text-red-300 px-3 py-1.5 rounded text-xs font-semibold border border-red-900/50 flex items-center gap-1"
                            >
                              <X size={12} /> Reject Grievance
                            </button>
                          </div>

                          {/* Remarks Log */}
                          <div className="space-y-1.5 pt-2">
                            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Office Remarks Log</p>
                            {trackedComplaint.remarks && trackedComplaint.remarks.length > 0 ? (
                              <div className="space-y-2 max-h-36 overflow-y-auto">
                                {trackedComplaint.remarks.map((rem, idx) => (
                                  <div key={idx} className="bg-slate-950 border border-slate-850 p-2.5 rounded-lg text-xs leading-relaxed">
                                    <p className="text-slate-200">{rem.text}</p>
                                    <p className="text-[9px] text-slate-500 font-semibold mt-1">By {rem.by} on {new Date(rem.date).toLocaleDateString()}</p>
                                  </div>
                                ))}
                              </div>
                            ) : (
                              <p className="text-[10px] text-slate-500 italic">No administrative comments registered.</p>
                            )}

                            {/* Add remark */}
                            <div className="flex gap-2 mt-2">
                              <input 
                                type="text"
                                placeholder="Add official note..."
                                className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                                value={newRemarkText}
                                onChange={(e) => setNewRemarkText(e.target.value)}
                              />
                              <button
                                onClick={() => handleUpdateComplaint(trackedComplaint._id, trackedComplaint.status, newRemarkText)}
                                disabled={!newRemarkText.trim() || updating === trackedComplaint._id}
                                className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-700 disabled:opacity-55"
                              >
                                Save Note
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Grievances List */}
                  <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 shadow-lg space-y-6">
                    <div>
                      <h3 className="font-heading font-bold text-md text-white">Grievance Logs Registry</h3>
                      <p className="text-xs text-slate-400 mt-0.5">List of all active, resolved, and rejected civic concerns</p>
                    </div>

                    <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-900/60 text-xs font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                            <th className="p-4">Tracking ID</th>
                            <th className="p-4">Citizen</th>
                            <th className="p-4">Issue Category</th>
                            <th className="p-4">Description</th>
                            <th className="p-4">Status</th>
                            <th className="p-4">Date Filed</th>
                            <th className="p-4">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800 text-sm">
                          {complaints.map(c => (
                            <tr 
                              key={c._id} 
                              className="hover:bg-slate-900/30 transition-colors"
                            >
                              <td className="p-4 font-mono font-bold text-xs text-red-400">{c.trackingId}</td>
                              <td className="p-4">
                                <p className="font-bold text-slate-200">{c.name}</p>
                                <p className="text-[10px] text-slate-500 font-mono">{c.mobile}</p>
                              </td>
                              <td className="p-4 text-slate-300 font-medium">{c.issueType}</td>
                              <td className="p-4 text-slate-400 max-w-xs truncate">{c.description}</td>
                              <td className="p-4">
                                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                                  c.status === "pending" ? "bg-amber-950 text-amber-400 border border-amber-900/60" :
                                  c.status === "resolved" ? "bg-green-950 text-green-400 border border-green-900/60" :
                                  "bg-red-950/40 text-red-400 border border-red-900/60"
                                }`}>
                                  {c.status}
                                </span>
                              </td>
                              <td className="p-4 text-slate-500 font-mono text-xs">
                                {new Date(c.createdAt).toLocaleDateString()}
                              </td>
                              <td className="p-4">
                                {c.status === "pending" || c.status === "in-progress" ? (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      handleUpdateComplaint(c._id, "resolved", "Marked as done by admin.");
                                    }}
                                    disabled={updating === c._id}
                                    className="flex items-center gap-1 bg-green-800 hover:bg-green-700 text-green-100 px-3 py-1.5 rounded-lg text-[11px] font-bold transition-colors disabled:opacity-50 shadow-sm"
                                  >
                                    {updating === c._id ? (
                                      <Loader2 size={11} className="animate-spin" />
                                    ) : (
                                      <Check size={11} />
                                    )}
                                    Done
                                  </button>
                                ) : (
                                  <span className="text-[10px] font-bold text-slate-500 italic">Closed</span>
                                )}
                              </td>
                            </tr>
                          ))}
                          {complaints.length === 0 && (
                            <tr>
                              <td colSpan={7} className="p-8 text-center text-slate-500 text-sm">No complaints logged in database.</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
