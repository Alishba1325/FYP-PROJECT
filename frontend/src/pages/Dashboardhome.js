


// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Menu, Bell, ShieldAlert, Video, LogOut, Clock,
//   MapPin, CheckCircle, X, ChevronRight, Activity, Eye, Loader2
// } from "lucide-react";

// export default function Dashboardhome() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [incidents, setIncidents] = useState([]);
//   const [isLoading, setIsLoading] = useState(true); // Loading state add ki hai

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) return navigate("/login");

//     const fetchData = async () => {
//       try {
//         // Dono fetches ko parallel chala rahe hain fast loading ke liye
//         const [userRes, incidentsRes] = await Promise.all([
//           fetch("http://localhost:5000/api/dashboard", {
//             headers: { Authorization: `Bearer ${token}` },
//           }),
//           fetch("http://localhost:5000/api/incidents")
//         ]);

//         if (userRes.ok) {
//           const userData = await userRes.json();
//           setUser(userData.user);
//         } else {
//           navigate("/login");
//         }

//         if (incidentsRes.ok) {
//           const incidentData = await incidentsRes.json();
//           setIncidents(incidentData);
//         }
//       } catch (error) {
//         console.error("Fetch error:", error);
//       } finally {
//         // Thoda delay taaki animation smooth lage
//         setTimeout(() => setIsLoading(false), 800);
//       }
//     };

//     fetchData();
//   }, [navigate]);

//   const latest = incidents[0];
//   const confidenceScore = latest ? Math.round(latest.confidence * 100) : 0;

//   // LOADING SPINNER UI
//   if (isLoading) {
//     return (
//       <div className="min-h-screen bg-[#F0F4F8] flex flex-col items-center justify-center">
//         <motion.div 
//           initial={{ scale: 0.8, opacity: 0 }}
//           animate={{ scale: 1, opacity: 1 }}
//           className="flex flex-col items-center"
//         >
//           <div className="relative mb-4">
//             <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
//             <ShieldAlert className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-600" size={24} />
//           </div>
//           <p className="text-slate-500 font-bold tracking-widest text-xs uppercase animate-pulse">
//             Initializing Secure Link...
//           </p>
//         </motion.div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#F0F4F8] text-slate-900 font-sans selection:bg-blue-100">
      
//       {/* HEADER */}
//       <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 shadow-sm">
//         <div className="max-w-[1600px] mx-auto h-16 px-4 sm:px-8 flex items-center justify-between">
//           <div className="flex items-center gap-5">
//             <motion.button 
//               whileTap={{ scale: 0.9 }}
//               onClick={() => setMenuOpen(true)}
//               className="p-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all"
//             >
//               <Menu size={20} className="text-slate-700" />
//             </motion.button>
//             <div className="flex items-center gap-2.5">
//               <div className="bg-gradient-to-tr from-blue-600 to-indigo-600 p-2 rounded-xl shadow-lg shadow-blue-200">
//                 <ShieldAlert className="text-white" size={20} />
//               </div>
//               <h1 className="font-black text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 hidden sm:block">
//                 SENTINEL<span className="text-blue-600 font-extralight">AI</span>
//               </h1>
//             </div>
//           </div>

//           <div className="flex items-center gap-2 sm:gap-6">
//             <button className="relative p-2.5 text-slate-500 hover:bg-slate-100 rounded-full transition-all">
//               <Bell size={22} />
//               <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-bounce"></span>
//             </button>
            
//             <div className="h-8 w-[1px] bg-slate-200 mx-2 hidden sm:block" />

//             <div className="flex items-center gap-3">
//               <div className="hidden md:block text-right">
//                 <p className="text-xs font-bold text-slate-800">{user?.name || "Admin User"}</p>
//                 <p className="text-[10px] text-blue-600 font-bold uppercase tracking-widest">Master Control</p>
//               </div>
//               <motion.div 
//                 whileHover={{ rotate: 5 }}
//                 className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-700 text-white flex items-center justify-center font-bold shadow-md border-2 border-white"
//               >
//                 {user?.name?.[0] || "A"}
//               </motion.div>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* SIDEBAR OVERLAY */}
//       <AnimatePresence>
//         {menuOpen && (
//           <>
//             <motion.div 
//               initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
//               className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md" 
//               onClick={() => setMenuOpen(false)} 
//             />
//             <motion.aside 
//               initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
//               transition={{ type: "spring", damping: 25, stiffness: 200 }}
//               className="fixed left-0 top-0 bottom-0 z-[60] w-80 bg-white shadow-2xl p-8 flex flex-col"
//             >
//               <div className="flex items-center justify-between mb-12">
//                 <div className="flex items-center gap-2">
//                   <div className="w-8 h-8 bg-blue-600 rounded-lg" />
//                   <span className="font-bold text-xl uppercase tracking-tighter">Navigation</span>
//                 </div>
//                 <button onClick={() => setMenuOpen(false)} className="p-2 hover:bg-red-50 text-red-400 rounded-xl transition-colors">
//                   <X size={24} />
//                 </button>
//               </div>
              
//               <nav className="space-y-3 flex-1">
//                 <SidebarItem icon={<Activity size={20}/>} label="Live Monitoring" active onClick={() => navigate("/dashboard")} />
//                 <SidebarItem icon={<Video size={20}/>} label="Incident Archives" onClick={() => navigate("/incidents")} />
//               </nav>

//               <button
//                 onClick={() => { localStorage.removeItem("token"); navigate("/login"); }}
//                 className="flex items-center gap-3 p-4 w-full text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all font-bold mt-auto"
//               >
//                 <LogOut size={20} /> Logout System
//               </button>
//             </motion.aside>
//           </>
//         )}
//       </AnimatePresence>

//       {/* MAIN CONTENT */}
//       <main className="max-w-[1600px] mx-auto p-4 sm:p-8">
        
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
//           {/* LEFT: VIDEO FEED */}
//           <motion.section 
//             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
//             className="lg:col-span-8 group"
//           >
//             <div className="relative bg-white p-2 sm:p-4 rounded-[2.5rem] shadow-2xl shadow-blue-900/5 border border-white">
//               <div className="relative aspect-video bg-slate-900 rounded-[2rem] overflow-hidden shadow-inner">
//                 {latest?.videoPath ? (
//                   <video
//                     controls autoPlay muted loop
//                     className="w-full h-full object-cover"
//                     src={`http://localhost:5000${latest.videoPath}`}
//                   />
//                 ) : (
//                   <div className="w-full h-full flex flex-col items-center justify-center bg-slate-950 text-slate-500">
//                     <Video size={64} className="opacity-20 animate-pulse" />
//                     <p className="mt-4 font-mono text-xs tracking-widest uppercase">Connecting to secure stream...</p>
//                   </div>
//                 )}
                
//                 <div className="absolute top-6 left-6 flex items-center gap-3">
//                   <div className="flex items-center gap-2 bg-red-600/90 backdrop-blur-xl px-4 py-2 rounded-full text-white text-[10px] font-black uppercase tracking-[0.2em]">
//                     <span className="w-2 h-2 bg-white rounded-full animate-ping"></span>
//                     Live Feed
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </motion.section>

//           {/* RIGHT: ANALYTICS */}
//           <section className="lg:col-span-4 space-y-6">
            
//             <motion.div 
//               initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
//               transition={{ delay: 0.1 }}
//               className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/60 border border-slate-100 relative overflow-hidden"
//             >
//               <div className="flex justify-between items-start mb-10">
//                 <div>
//                   <h2 className="font-black text-3xl tracking-tighter text-slate-800 italic">ANALYSIS</h2>
//                   <p className="text-blue-600 text-[10px] font-black uppercase tracking-[0.3em] mt-1">Real-time AI Logic</p>
//                 </div>
//                 <div className="text-right">
//                   <div className="text-4xl font-black text-slate-900 leading-none">{confidenceScore}%</div>
//                 </div>
//               </div>

//               <div className="space-y-3">
//                 <InfoCard icon={<Clock size={18} />} label="System Timestamp" value={latest ? new Date(latest.timestamp).toLocaleTimeString() : "00:00:00"} />
//                 <InfoCard icon={<MapPin size={18} />} label="Incident Sector" value="Zone 3 - North Wing" />
//                 <InfoCard icon={<ShieldAlert size={18} />} label="Threat Level" value="Level 2 (High)" color="text-orange-500" />
//               </div>

//               <div className="mt-10 grid grid-cols-2 gap-4">
//                 <button className="bg-slate-50 text-slate-600 py-4 rounded-2xl font-black text-xs uppercase tracking-widest border border-slate-200/50">False Alarm</button>
//                 <button className="bg-blue-600 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-200 transition-all">Confirm</button>
//               </div>
//             </motion.div>
//           </section>
//         </div>
//       </main>
//     </div>
//   );
// }

// // Reusable components
// function SidebarItem({ icon, label, onClick, active = false }) {
//   return (
//     <button onClick={onClick} className={`flex items-center gap-4 w-full p-4 rounded-2xl transition-all font-bold ${active ? "bg-blue-600 text-white shadow-xl shadow-blue-100" : "text-slate-400 hover:text-slate-900 hover:bg-slate-50"}`}>
//       {icon} <span className="text-sm tracking-tight">{label}</span>
//     </button>
//   );
// }

// function InfoCard({ icon, label, value, color="text-slate-900" }) {
//   return (
//     <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/50 border border-transparent hover:border-slate-100 transition-all">
//       <div className="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center text-blue-600">{icon}</div>
//       <div>
//         <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">{label}</p>
//         <p className={`text-sm font-bold ${color}`}>{value}</p>
//       </div>
//     </div>
//   );
// }


// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Menu, Bell, ShieldAlert, Video, LogOut, Clock,
//   MapPin, CheckCircle, X, ChevronRight, Activity, Eye, Loader2
// } from "lucide-react";

// export default function Dashboardhome() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [incidents, setIncidents] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) return navigate("/login");

//     const fetchData = async () => {
//       try {
//         const [userRes, incidentsRes] = await Promise.all([
//           fetch("http://localhost:5000/api/dashboard", {
//             headers: { Authorization: `Bearer ${token}` },
//           }),
//           fetch("http://localhost:5000/api/incidents")
//         ]);

//         if (userRes.ok) {
//           const userData = await userRes.json();
//           setUser(userData.user);
//         } else {
//           navigate("/login");
//         }

//         if (incidentsRes.ok) {
//           const incidentData = await incidentsRes.json();

//           // ✅ ADD THIS LINE
//           console.log("Incidents", incidentData);

//           setIncidents(incidentData);
//         }
//       } catch (error) {
//         console.error("Fetch error:", error);
//       } finally {
//         setTimeout(() => setIsLoading(false), 800);
//       }
//     };

//     fetchData();
//   }, [navigate]);

//   const latest = incidents[0];
//   const confidenceScore = latest ? Math.round(latest.confidence * 100) : 0;

//   if (isLoading) {
//     return (
//       <div className="min-h-screen bg-[#F0F4F8] flex flex-col items-center justify-center">
//         <motion.div 
//           initial={{ scale: 0.8, opacity: 0 }}
//           animate={{ scale: 1, opacity: 1 }}
//           className="flex flex-col items-center"
//         >
//           <div className="relative mb-4">
//             <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
//             <ShieldAlert className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-600" size={24} />
//           </div>
//           <p className="text-slate-500 font-bold tracking-widest text-xs uppercase animate-pulse">
//             Initializing Secure Link...
//           </p>
//         </motion.div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#F0F4F8] text-slate-900 font-sans selection:bg-blue-100">
      
//       {/* HEADER */}
//       <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 shadow-sm">
//         <div className="max-w-[1600px] mx-auto h-16 px-4 sm:px-8 flex items-center justify-between">
//           <div className="flex items-center gap-5">
//             <motion.button 
//               whileTap={{ scale: 0.9 }}
//               onClick={() => setMenuOpen(true)}
//               className="p-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all"
//             >
//               <Menu size={20} className="text-slate-700" />
//             </motion.button>
//             <div className="flex items-center gap-2.5">
//               <div className="bg-gradient-to-tr from-blue-600 to-indigo-600 p-2 rounded-xl shadow-lg shadow-blue-200">
//                 <ShieldAlert className="text-white" size={20} />
//               </div>
//               <h1 className="font-black text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 hidden sm:block">
//                 SENTINEL<span className="text-blue-600 font-extralight">AI</span>
//               </h1>
//             </div>
//           </div>

//           <div className="flex items-center gap-2 sm:gap-6">
//             <button className="relative p-2.5 text-slate-500 hover:bg-slate-100 rounded-full transition-all">
//               <Bell size={22} />
//               <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-bounce"></span>
//             </button>
            
//             <div className="h-8 w-[1px] bg-slate-200 mx-2 hidden sm:block" />

//             <div className="flex items-center gap-3">
//               <div className="hidden md:block text-right">
//                 <p className="text-xs font-bold text-slate-800">{user?.name || "Admin User"}</p>
//                 <p className="text-[10px] text-blue-600 font-bold uppercase tracking-widest">Master Control</p>
//               </div>
//               <motion.div 
//                 whileHover={{ rotate: 5 }}
//                 className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-700 text-white flex items-center justify-center font-bold shadow-md border-2 border-white"
//               >
//                 {user?.name?.[0] || "A"}
//               </motion.div>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* SIDEBAR OVERLAY */}
//       <AnimatePresence>
//         {menuOpen && (
//           <>
//             <motion.div 
//               initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
//               className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md" 
//               onClick={() => setMenuOpen(false)} 
//             />
//             <motion.aside 
//               initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
//               transition={{ type: "spring", damping: 25, stiffness: 200 }}
//               className="fixed left-0 top-0 bottom-0 z-[60] w-80 bg-white shadow-2xl p-8 flex flex-col"
//             >
//               <div className="flex items-center justify-between mb-12">
//                 <div className="flex items-center gap-2">
//                   <div className="w-8 h-8 bg-blue-600 rounded-lg" />
//                   <span className="font-bold text-xl uppercase tracking-tighter">Navigation</span>
//                 </div>
//                 <button onClick={() => setMenuOpen(false)} className="p-2 hover:bg-red-50 text-red-400 rounded-xl transition-colors">
//                   <X size={24} />
//                 </button>
//               </div>
              
//               <nav className="space-y-3 flex-1">
//                 <SidebarItem icon={<Activity size={20}/>} label="Live Monitoring" active onClick={() => navigate("/dashboard")} />
//                 <SidebarItem icon={<Video size={20}/>} label="Incident Archives" onClick={() => navigate("/incidents")} />
//               </nav>

//               <button
//                 onClick={() => { localStorage.removeItem("token"); navigate("/login"); }}
//                 className="flex items-center gap-3 p-4 w-full text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all font-bold mt-auto"
//               >
//                 <LogOut size={20} /> Logout System
//               </button>
//             </motion.aside>
//           </>
//         )}
//       </AnimatePresence>

//       {/* MAIN CONTENT */}
//       <main className="max-w-[1600px] mx-auto p-4 sm:p-8">
        
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
//           {/* LEFT: VIDEO FEED */}
//           <motion.section 
//             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
//             className="lg:col-span-8 group"
//           >
//             <div className="relative bg-white p-2 sm:p-4 rounded-[2.5rem] shadow-2xl shadow-blue-900/5 border border-white">
//               <div className="relative aspect-video bg-slate-900 rounded-[2rem] overflow-hidden shadow-inner">
//                 {latest?.videoPath ? (
//                   <video
//                     controls autoPlay muted loop
//                     className="w-full h-full object-cover"
//                     src={`http://localhost:5000${latest.videoPath}`}
//                   />
//                 ) : (
//                   <div className="w-full h-full flex flex-col items-center justify-center bg-slate-950 text-slate-500">
//                     <Video size={64} className="opacity-20 animate-pulse" />
//                     <p className="mt-4 font-mono text-xs tracking-widest uppercase">Connecting to secure stream...</p>
//                   </div>
//                 )}
                
//                 <div className="absolute top-6 left-6 flex items-center gap-3">
//                   <div className="flex items-center gap-2 bg-red-600/90 backdrop-blur-xl px-4 py-2 rounded-full text-white text-[10px] font-black uppercase tracking-[0.2em]">
//                     <span className="w-2 h-2 bg-white rounded-full animate-ping"></span>
//                     Live Feed
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </motion.section>

//           {/* RIGHT: ANALYTICS */}
//           <section className="lg:col-span-4 space-y-6">
            
//             <motion.div 
//               initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
//               transition={{ delay: 0.1 }}
//               className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/60 border border-slate-100 relative overflow-hidden"
//             >
//               <div className="flex justify-between items-start mb-10">
//                 <div>
//                   <h2 className="font-black text-3xl tracking-tighter text-slate-800 italic">ANALYSIS</h2>
//                   <p className="text-blue-600 text-[10px] font-black uppercase tracking-[0.3em] mt-1">Real-time AI Logic</p>
//                 </div>
//                 <div className="text-right">
//                   <div className="text-4xl font-black text-slate-900 leading-none">{confidenceScore}%</div>
//                 </div>
//               </div>

//               <div className="space-y-3">
//                 <InfoCard icon={<Clock size={18} />} label="System Timestamp" value={latest ? new Date(latest.timestamp).toLocaleTimeString() : "00:00:00"} />
//                 <InfoCard icon={<MapPin size={18} />} label="Incident Sector" value="Zone 3 - North Wing" />
//                 <InfoCard icon={<ShieldAlert size={18} />} label="Threat Level" value="Level 2 (High)" color="text-orange-500" />
//               </div>

//               <div className="mt-10 grid grid-cols-2 gap-4">
//                 <button className="bg-slate-50 text-slate-600 py-4 rounded-2xl font-black text-xs uppercase tracking-widest border border-slate-200/50">False Alarm</button>
//                 <button className="bg-blue-600 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-200 transition-all">Confirm</button>
//               </div>
//             </motion.div>
//           </section>
//         </div>
//       </main>
//     </div>
//   );
// }

// // Reusable components
// function SidebarItem({ icon, label, onClick, active = false }) {
//   return (
//     <button onClick={onClick} className={`flex items-center gap-4 w-full p-4 rounded-2xl transition-all font-bold ${active ? "bg-blue-600 text-white shadow-xl shadow-blue-100" : "text-slate-400 hover:text-slate-900 hover:bg-slate-50"}`}>
//       {icon} <span className="text-sm tracking-tight">{label}</span>
//     </button>
//   );
// }

// function InfoCard({ icon, label, value, color="text-slate-900" }) {
//   return (
//     <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/50 border border-transparent hover:border-slate-100 transition-all">
//       <div className="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center text-blue-600">{icon}</div>
//       <div>
//         <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">{label}</p>
//         <p className={`text-sm font-bold ${color}`}>{value}</p>
//       </div>
//     </div>
//   );
// }


// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Menu, Bell, ShieldAlert, Video, LogOut, Clock,
//   MapPin, X, Activity
// } from "lucide-react";

// export default function Dashboardhome() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [incidents, setIncidents] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);

//   // --- UPDATED USEEFFECT WITH POLLING ---
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) return navigate("/login");

//     const fetchData = async () => {
//       try {
//         const [userRes, incidentsRes] = await Promise.all([
//           fetch("http://localhost:5000/api/dashboard", {
//             headers: { Authorization: `Bearer ${token}` },
//           }),
//           fetch("http://localhost:5000/api/incidents")
//         ]);

//         // User Data Handling
//         if (userRes.ok) {
//           const userData = await userRes.json();
//           setUser(userData.user);
//         } else if (userRes.status === 401) {
//           // Agar token expire ho gaya ho
//           localStorage.removeItem("token");
//           navigate("/login");
//         }

//         // Incidents Data Handling
//         if (incidentsRes.ok) {
//           const incidentData = await incidentsRes.json();
//           setIncidents(incidentData);
//         }
//       } catch (error) {
//         console.error("Fetch error:", error);
//       } finally {
//         // Sirf pehli baar loading screen dikhane ke liye
//         setIsLoading(false);
//       }
//     };

//     fetchData(); // Pehli baar data lane ke liye call karein

//     const interval = setInterval(fetchData, 5000); // Har 5 second baad refresh

//     return () => clearInterval(interval); // Component unmount hone par interval saaf karein
//   }, [navigate]);

//   const latest = incidents[0];
//   const confidenceScore = latest ? Math.round(latest.confidence * 100) : 0;

//   if (isLoading) {
//     return (
//       <div className="min-h-screen bg-[#F0F4F8] flex flex-col items-center justify-center">
//         <motion.div 
//           initial={{ scale: 0.8, opacity: 0 }}
//           animate={{ scale: 1, opacity: 1 }}
//           className="flex flex-col items-center"
//         >
//           <div className="relative mb-4">
//             <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
//             <ShieldAlert className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-600" size={24} />
//           </div>
//           <p className="text-slate-500 font-bold tracking-widest text-xs uppercase animate-pulse">
//             Initializing Secure Link...
//           </p>
//         </motion.div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#F0F4F8] text-slate-900 font-sans selection:bg-blue-100">
      
//       {/* HEADER */}
//       <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 shadow-sm">
//         <div className="max-w-[1600px] mx-auto h-16 px-4 sm:px-8 flex items-center justify-between">
//           <div className="flex items-center gap-5">
//             <motion.button 
//               whileTap={{ scale: 0.9 }}
//               onClick={() => setMenuOpen(true)}
//               className="p-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all"
//             >
//               <Menu size={20} className="text-slate-700" />
//             </motion.button>
//             <div className="flex items-center gap-2.5">
//               <div className="bg-gradient-to-tr from-blue-600 to-indigo-600 p-2 rounded-xl shadow-lg shadow-blue-200">
//                 <ShieldAlert className="text-white" size={20} />
//               </div>
//               <h1 className="font-black text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 hidden sm:block">
//                 SENTINEL<span className="text-blue-600 font-extralight">AI</span>
//               </h1>
//             </div>
//           </div>

//           <div className="flex items-center gap-2 sm:gap-6">
//             <button className="relative p-2.5 text-slate-500 hover:bg-slate-100 rounded-full transition-all">
//               <Bell size={22} />
//               <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-bounce"></span>
//             </button>
            
//             <div className="h-8 w-[1px] bg-slate-200 mx-2 hidden sm:block" />

//             <div className="flex items-center gap-3">
//               <div className="hidden md:block text-right">
//                 <p className="text-xs font-bold text-slate-800">{user?.name || "Admin User"}</p>
//                 <p className="text-[10px] text-blue-600 font-bold uppercase tracking-widest">Master Control</p>
//               </div>
//               <motion.div 
//                 whileHover={{ rotate: 5 }}
//                 className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-700 text-white flex items-center justify-center font-bold shadow-md border-2 border-white"
//               >
//                 {user?.name?.[0] || "A"}
//               </motion.div>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* SIDEBAR OVERLAY */}
//       <AnimatePresence>
//         {menuOpen && (
//           <>
//             <motion.div 
//               initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
//               className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md" 
//               onClick={() => setMenuOpen(false)} 
//             />
//             <motion.aside 
//               initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
//               transition={{ type: "spring", damping: 25, stiffness: 200 }}
//               className="fixed left-0 top-0 bottom-0 z-[60] w-80 bg-white shadow-2xl p-8 flex flex-col"
//             >
//               <div className="flex items-center justify-between mb-12">
//                 <div className="flex items-center gap-2">
//                   <div className="w-8 h-8 bg-blue-600 rounded-lg" />
//                   <span className="font-bold text-xl uppercase tracking-tighter">Navigation</span>
//                 </div>
//                 <button onClick={() => setMenuOpen(false)} className="p-2 hover:bg-red-50 text-red-400 rounded-xl transition-colors">
//                   <X size={24} />
//                 </button>
//               </div>
              
//               <nav className="space-y-3 flex-1">
//                 <SidebarItem icon={<Activity size={20}/>} label="Live Monitoring" active onClick={() => navigate("/dashboard")} />
//                 <SidebarItem icon={<Video size={20}/>} label="Incident Archives" onClick={() => navigate("/incidents")} />
//               </nav>

//               <button
//                 onClick={() => { localStorage.removeItem("token"); navigate("/login"); }}
//                 className="flex items-center gap-3 p-4 w-full text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all font-bold mt-auto"
//               >
//                 <LogOut size={20} /> Logout System
//               </button>
//             </motion.aside>
//           </>
//         )}
//       </AnimatePresence>

//       {/* MAIN CONTENT */}
//       <main className="max-w-[1600px] mx-auto p-4 sm:p-8">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
//           {/* LEFT: VIDEO FEED */}
//           <motion.section 
//             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
//             className="lg:col-span-8 group"
//           >
//             <div className="relative bg-white p-2 sm:p-4 rounded-[2.5rem] shadow-2xl shadow-blue-900/5 border border-white">
//               <div className="relative aspect-video bg-slate-900 rounded-[2rem] overflow-hidden shadow-inner">
//                 {latest?.videoPath ? (
//                   <video
//                     key={latest.videoPath} // Video change hone par element refresh ho
//                     controls autoPlay muted loop
//                     className="w-full h-full object-cover"
//                     src={`http://localhost:5000${latest.videoPath}`}
//                   />
//                 ) : (
//                   <div className="w-full h-full flex flex-col items-center justify-center bg-slate-950 text-slate-500">
//                     <Video size={64} className="opacity-20 animate-pulse" />
//                     <p className="mt-4 font-mono text-xs tracking-widest uppercase">Awaiting Incident Detection...</p>
//                   </div>
//                 )}
                
//                 <div className="absolute top-6 left-6 flex items-center gap-3">
//                   <div className="flex items-center gap-2 bg-red-600/90 backdrop-blur-xl px-4 py-2 rounded-full text-white text-[10px] font-black uppercase tracking-[0.2em]">
//                     <span className="w-2 h-2 bg-white rounded-full animate-ping"></span>
//                     Live Feed
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </motion.section>

//           {/* RIGHT: ANALYTICS */}
//           <section className="lg:col-span-4 space-y-6">
//             <motion.div 
//               initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
//               transition={{ delay: 0.1 }}
//               className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/60 border border-slate-100 relative overflow-hidden"
//             >
//               <div className="flex justify-between items-start mb-10">
//                 <div>
//                   <h2 className="font-black text-3xl tracking-tighter text-slate-800 italic">ANALYSIS</h2>
//                   <p className="text-blue-600 text-[10px] font-black uppercase tracking-[0.3em] mt-1">Real-time AI Logic</p>
//                 </div>
//                 <div className="text-right">
//                   <div className="text-4xl font-black text-slate-900 leading-none">{confidenceScore}%</div>
//                 </div>
//               </div>

//               <div className="space-y-3">
//                 <InfoCard icon={<Clock size={18} />} label="System Timestamp" value={latest ? new Date(latest.timestamp).toLocaleTimeString() : "00:00:00"} />
//                 <InfoCard icon={<MapPin size={18} />} label="Incident Sector" value="Zone 3 - North Wing" />
//                 <InfoCard icon={<ShieldAlert size={18} />} label="Threat Level" value={confidenceScore > 80 ? "Level 1 (Critical)" : "Level 2 (High)"} color={confidenceScore > 80 ? "text-red-600" : "text-orange-500"} />
//               </div>

//               <div className="mt-10 grid grid-cols-2 gap-4">
//                 <button className="bg-slate-50 text-slate-600 py-4 rounded-2xl font-black text-xs uppercase tracking-widest border border-slate-200/50">False Alarm</button>
//                 <button className="bg-blue-600 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-200 transition-all">Confirm</button>
//               </div>
//             </motion.div>
//           </section>
//         </div>
//       </main>
//     </div>
//   );
// }

// // Reusable components
// function SidebarItem({ icon, label, onClick, active = false }) {
//   return (
//     <button onClick={onClick} className={`flex items-center gap-4 w-full p-4 rounded-2xl transition-all font-bold ${active ? "bg-blue-600 text-white shadow-xl shadow-blue-100" : "text-slate-400 hover:text-slate-900 hover:bg-slate-50"}`}>
//       {icon} <span className="text-sm tracking-tight">{label}</span>
//     </button>
//   );
// }

// function InfoCard({ icon, label, value, color="text-slate-900" }) {
//   return (
//     <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/50 border border-transparent hover:border-slate-100 transition-all">
//       <div className="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center text-blue-600">{icon}</div>
//       <div>
//         <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">{label}</p>
//         <p className={`text-sm font-bold ${color}`}>{value}</p>
//       </div>
//     </div>
//   );
// }

// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   Menu, Bell, ShieldAlert, Video, LogOut, Clock,
//   MapPin, X, Activity
// } from "lucide-react";

// export default function Dashboardhome() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [incidents, setIncidents] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);

//   // --- UPDATED USEEFFECT WITH POLLING ---
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) return navigate("/login");

//     const fetchData = async () => {
//       try {
//         const [userRes, incidentsRes] = await Promise.all([
//           fetch("http://localhost:5000/api/dashboard", {
//             headers: { Authorization: `Bearer ${token}` },
//           }),
//           fetch("http://localhost:5000/api/incidents")
//         ]);

//         if (userRes.ok) {
//           const userData = await userRes.json();
//           setUser(userData.user);
//         } else if (userRes.status === 401) {
//           localStorage.removeItem("token");
//           navigate("/login");
//         }

//         if (incidentsRes.ok) {
//           const incidentData = await incidentsRes.json();
//           setIncidents(incidentData);
//         }
//       } catch (error) {
//         console.error("Fetch error:", error);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchData();
//     const interval = setInterval(fetchData, 5000); 

//     return () => clearInterval(interval);
//   }, [navigate]);

//   const latest = incidents[0];
//   const confidenceScore = latest ? Math.round(latest.confidence * 100) : 0;

//   if (isLoading) {
//     return (
//       <div className="min-h-screen bg-[#F0F4F8] flex flex-col items-center justify-center">
//         <motion.div 
//           initial={{ scale: 0.8, opacity: 0 }}
//           animate={{ scale: 1, opacity: 1 }}
//           className="flex flex-col items-center"
//         >
//           <div className="relative mb-4">
//             <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
//             <ShieldAlert className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-600" size={24} />
//           </div>
//           <p className="text-slate-500 font-bold tracking-widest text-xs uppercase animate-pulse">
//             Initializing Secure Link...
//           </p>
//         </motion.div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#F0F4F8] text-slate-900 font-sans selection:bg-blue-100">
      
//       {/* HEADER */}
//       <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 shadow-sm">
//         <div className="max-w-[1600px] mx-auto h-16 px-4 sm:px-8 flex items-center justify-between">
//           <div className="flex items-center gap-5">
//             <motion.button 
//               whileTap={{ scale: 0.9 }}
//               onClick={() => setMenuOpen(true)}
//               className="p-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all"
//             >
//               <Menu size={20} className="text-slate-700" />
//             </motion.button>
//             <div className="flex items-center gap-2.5">
//               <div className="bg-gradient-to-tr from-blue-600 to-indigo-600 p-2 rounded-xl shadow-lg shadow-blue-200">
//                 <ShieldAlert className="text-white" size={20} />
//               </div>
//               <h1 className="font-black text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 hidden sm:block">
//                 SENTINEL<span className="text-blue-600 font-extralight">AI</span>
//               </h1>
//             </div>
//           </div>

//           <div className="flex items-center gap-2 sm:gap-6">
//             <button className="relative p-2.5 text-slate-500 hover:bg-slate-100 rounded-full transition-all">
//               <Bell size={22} />
//               <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-bounce"></span>
//             </button>
            
//             <div className="h-8 w-[1px] bg-slate-200 mx-2 hidden sm:block" />

//             <div className="flex items-center gap-3">
//               <div className="hidden md:block text-right">
//                 <p className="text-xs font-bold text-slate-800">{user?.name || "Admin User"}</p>
//                 <p className="text-[10px] text-blue-600 font-bold uppercase tracking-widest">Master Control</p>
//               </div>
//               <motion.div 
//                 whileHover={{ rotate: 5 }}
//                 className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-700 text-white flex items-center justify-center font-bold shadow-md border-2 border-white"
//               >
//                 {user?.name?.[0] || "A"}
//               </motion.div>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* SIDEBAR OVERLAY */}
//       <AnimatePresence>
//         {menuOpen && (
//           <>
//             <motion.div 
//               initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
//               className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md" 
//               onClick={() => setMenuOpen(false)} 
//             />
//             <motion.aside 
//               initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
//               transition={{ type: "spring", damping: 25, stiffness: 200 }}
//               className="fixed left-0 top-0 bottom-0 z-[60] w-80 bg-white shadow-2xl p-8 flex flex-col"
//             >
//               <div className="flex items-center justify-between mb-12">
//                 <div className="flex items-center gap-2">
//                   <div className="w-8 h-8 bg-blue-600 rounded-lg" />
//                   <span className="font-bold text-xl uppercase tracking-tighter">Navigation</span>
//                 </div>
//                 <button onClick={() => setMenuOpen(false)} className="p-2 hover:bg-red-50 text-red-400 rounded-xl transition-colors">
//                   <X size={24} />
//                 </button>
//               </div>
              
//               <nav className="space-y-3 flex-1">
//                 <SidebarItem icon={<Activity size={20}/>} label="Live Monitoring" active onClick={() => navigate("/dashboard")} />
//                 <SidebarItem icon={<Video size={20}/>} label="Incident Archives" onClick={() => navigate("/incidents")} />
//               </nav>

//               <button
//                 onClick={() => { localStorage.removeItem("token"); navigate("/login"); }}
//                 className="flex items-center gap-3 p-4 w-full text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all font-bold mt-auto"
//               >
//                 <LogOut size={20} /> Logout System
//               </button>
//             </motion.aside>
//           </>
//         )}
//       </AnimatePresence>

//       {/* MAIN CONTENT */}
//       <main className="max-w-[1600px] mx-auto p-4 sm:p-8">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
//           {/* LEFT: VIDEO FEED UPDATED */}
//           <motion.section 
//             initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
//             className="lg:col-span-8 group"
//           >
//             <div className="relative bg-white p-2 sm:p-4 rounded-[2.5rem] shadow-2xl shadow-blue-900/5 border border-white">
//               <div className="relative aspect-video bg-slate-900 rounded-[2rem] overflow-hidden shadow-inner flex items-center justify-center">
//                 {latest?.videoPath ? (
//                   <video
//                     key={latest._id} // ID based refresh for new incidents
//                     controls
//                     autoPlay
//                     muted
//                     loop
//                     className="w-full h-full object-cover shadow-2xl"
//                   >
//                     <source src={`http://localhost:5000${latest.videoPath}`} type="video/mp4" />
//                     Your browser does not support the video tag.
//                   </video>
//                 ) : (
//                   <div className="flex flex-col items-center justify-center text-slate-500">
//                     <Video size={64} className="opacity-20 animate-pulse mb-4" />
//                     <p className="font-mono text-xs tracking-widest uppercase italic">Awaiting Live Incident Detection...</p>
//                   </div>
//                 )}
                
//                 <div className="absolute top-6 left-6 flex items-center gap-3 pointer-events-none">
//                   <div className="flex items-center gap-2 bg-red-600/90 backdrop-blur-xl px-4 py-2 rounded-full text-white text-[10px] font-black uppercase tracking-[0.2em]">
//                     <span className="w-2 h-2 bg-white rounded-full animate-ping"></span>
//                     Live Feed
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </motion.section>

//           {/* RIGHT: ANALYTICS */}
//           <section className="lg:col-span-4 space-y-6">
//             <motion.div 
//               initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
//               transition={{ delay: 0.1 }}
//               className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/60 border border-slate-100 relative overflow-hidden"
//             >
//               <div className="flex justify-between items-start mb-10">
//                 <div>
//                   <h2 className="font-black text-3xl tracking-tighter text-slate-800 italic">ANALYSIS</h2>
//                   <p className="text-blue-600 text-[10px] font-black uppercase tracking-[0.3em] mt-1">Real-time AI Logic</p>
//                 </div>
//                 <div className="text-right">
//                   <div className="text-4xl font-black text-slate-900 leading-none">{confidenceScore}%</div>
//                 </div>
//               </div>

//               <div className="space-y-3">
//                 <InfoCard icon={<Clock size={18} />} label="System Timestamp" value={latest ? new Date(latest.timestamp).toLocaleTimeString() : "00:00:00"} />
//                 <InfoCard icon={<MapPin size={18} />} label="Incident Sector" value="Zone 3 - North Wing" />
//                 <InfoCard icon={<ShieldAlert size={18} />} label="Threat Level" value={confidenceScore > 80 ? "Level 1 (Critical)" : "Level 2 (High)"} color={confidenceScore > 80 ? "text-red-600" : "text-orange-500"} />
//               </div>

//               <div className="mt-10 grid grid-cols-2 gap-4">
//                 <button className="bg-slate-50 text-slate-600 py-4 rounded-2xl font-black text-xs uppercase tracking-widest border border-slate-200/50">False Alarm</button>
//                 <button className="bg-blue-600 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-200 transition-all">Confirm</button>
//               </div>
//             </motion.div>
//           </section>
//         </div>
//       </main>
//     </div>
//   );
// }

// // Reusable components
// function SidebarItem({ icon, label, onClick, active = false }) {
//   return (
//     <button onClick={onClick} className={`flex items-center gap-4 w-full p-4 rounded-2xl transition-all font-bold ${active ? "bg-blue-600 text-white shadow-xl shadow-blue-100" : "text-slate-400 hover:text-slate-900 hover:bg-slate-50"}`}>
//       {icon} <span className="text-sm tracking-tight">{label}</span>
//     </button>
//   );
// }

// function InfoCard({ icon, label, value, color="text-slate-900" }) {
//   return (
//     <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/50 border border-transparent hover:border-slate-100 transition-all">
//       <div className="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center text-blue-600">{icon}</div>
//       <div>
//         <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">{label}</p>
//         <p className={`text-sm font-bold ${color}`}>{value}</p>
//       </div>
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu, Bell, ShieldAlert, Video, LogOut, Clock,
  MapPin, X, Activity
} from "lucide-react";

export default function Dashboardhome() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [incidents, setIncidents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // --- POLLING LOGIC ---
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");

    const fetchData = async () => {
      try {
        const [userRes, incidentsRes] = await Promise.all([
          fetch("http://localhost:5000/api/dashboard", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch("http://localhost:5000/api/incidents")
        ]);

        if (userRes.ok) {
          const userData = await userRes.json();
          setUser(userData.user);
        } else if (userRes.status === 401) {
          localStorage.removeItem("token");
          navigate("/login");
        }

        if (incidentsRes.ok) {
          const incidentData = await incidentsRes.json();
          setIncidents(incidentData);
        }
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000); 

    return () => clearInterval(interval);
  }, [navigate]);

  const latest = incidents[0];
  const confidenceScore = latest ? Math.round(latest.confidence * 100) : 0;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F0F4F8] flex flex-col items-center justify-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="flex flex-col items-center"
        >
          <div className="relative mb-4">
            <div className="w-16 h-16 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin"></div>
            <ShieldAlert className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-600" size={24} />
          </div>
          <p className="text-slate-500 font-bold tracking-widest text-xs uppercase animate-pulse">
            Initializing Secure Link...
          </p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F0F4F8] text-slate-900 font-sans selection:bg-blue-100">
      
      {/* HEADER */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 shadow-sm">
        <div className="max-w-[1600px] mx-auto h-16 px-4 sm:px-8 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <motion.button 
              whileTap={{ scale: 0.9 }}
              onClick={() => setMenuOpen(true)}
              className="p-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all"
            >
              <Menu size={20} className="text-slate-700" />
            </motion.button>
            <div className="flex items-center gap-2.5">
              <div className="bg-gradient-to-tr from-blue-600 to-indigo-600 p-2 rounded-xl shadow-lg shadow-blue-200">
                <ShieldAlert className="text-white" size={20} />
              </div>
              <h1 className="font-black text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 hidden sm:block">
                SENTINEL<span className="text-blue-600 font-extralight">AI</span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-6">
            <button className="relative p-2.5 text-slate-500 hover:bg-slate-100 rounded-full transition-all">
              <Bell size={22} />
              <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-bounce"></span>
            </button>
            
            <div className="h-8 w-[1px] bg-slate-200 mx-2 hidden sm:block" />

            <div className="flex items-center gap-3">
              <div className="hidden md:block text-right">
                <p className="text-xs font-bold text-slate-800">{user?.name || "Admin User"}</p>
                <p className="text-[10px] text-blue-600 font-bold uppercase tracking-widest">Master Control</p>
              </div>
              <motion.div 
                whileHover={{ rotate: 5 }}
                className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-blue-700 text-white flex items-center justify-center font-bold shadow-md border-2 border-white"
              >
                {user?.name?.[0] || "A"}
              </motion.div>
            </div>
          </div>
        </div>
      </header>

      {/* SIDEBAR OVERLAY */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md" 
              onClick={() => setMenuOpen(false)} 
            />
            <motion.aside 
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 z-[60] w-80 bg-white shadow-2xl p-8 flex flex-col"
            >
              <div className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 bg-blue-600 rounded-lg" />
                  <span className="font-bold text-xl uppercase tracking-tighter">Navigation</span>
                </div>
                <button onClick={() => setMenuOpen(false)} className="p-2 hover:bg-red-50 text-red-400 rounded-xl transition-colors">
                  <X size={24} />
                </button>
              </div>
              
              <nav className="space-y-3 flex-1">
                <SidebarItem icon={<Activity size={20}/>} label="Live Monitoring" active onClick={() => navigate("/dashboard")} />
                <SidebarItem icon={<Video size={20}/>} label="Incident Archives" onClick={() => navigate("/incidents")} />
              </nav>

              <button
                onClick={() => { localStorage.removeItem("token"); navigate("/login"); }}
                className="flex items-center gap-3 p-4 w-full text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all font-bold mt-auto"
              >
                <LogOut size={20} /> Logout System
              </button>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* MAIN CONTENT */}
      <main className="max-w-[1600px] mx-auto p-4 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* LEFT: VIDEO FEED SECTION */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-8 group"
          >
            <div className="relative bg-white p-2 sm:p-4 rounded-[2.5rem] shadow-2xl shadow-blue-900/5 border border-white">
              <div className="relative aspect-video bg-slate-900 rounded-[2rem] overflow-hidden shadow-inner flex items-center justify-center">
                {latest?.videoPath ? (
                  <video
                    key={latest._id} 
                    controls
                    autoPlay
                    muted
                    className="w-full h-full object-cover shadow-2xl"
                  >
                    {/* Cache-busting URL added here */}
                    <source src={`http://localhost:5000${latest.videoPath}?t=${new Date().getTime()}`} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <div className="flex flex-col items-center justify-center text-slate-500">
                    <Video size={64} className="opacity-20 animate-pulse mb-4" />
                    <p className="font-mono text-xs tracking-widest uppercase italic">Awaiting Live Incident Detection...</p>
                  </div>
                )}
                
                <div className="absolute top-6 left-6 flex items-center gap-3 pointer-events-none">
                  <div className="flex items-center gap-2 bg-red-600/90 backdrop-blur-xl px-4 py-2 rounded-full text-white text-[10px] font-black uppercase tracking-[0.2em]">
                    <span className="w-2 h-2 bg-white rounded-full animate-ping"></span>
                    Live Feed
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* RIGHT: ANALYTICS SECTION */}
          <section className="lg:col-span-4 space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/60 border border-slate-100 relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-10">
                <div>
                  <h2 className="font-black text-3xl tracking-tighter text-slate-800 italic">ANALYSIS</h2>
                  <p className="text-blue-600 text-[10px] font-black uppercase tracking-[0.3em] mt-1">Real-time AI Logic</p>
                </div>
                <div className="text-right">
                  <div className="text-4xl font-black text-slate-900 leading-none">{confidenceScore}%</div>
                </div>
              </div>

              <div className="space-y-3">
                <InfoCard icon={<Clock size={18} />} label="System Timestamp" value={latest ? new Date(latest.timestamp).toLocaleTimeString() : "00:00:00"} />
                <InfoCard icon={<MapPin size={18} />} label="Incident Sector" value="Zone 3 - North Wing" />
                <InfoCard icon={<ShieldAlert size={18} />} label="Threat Level" value={confidenceScore > 80 ? "Level 1 (Critical)" : "Level 2 (High)"} color={confidenceScore > 80 ? "text-red-600" : "text-orange-500"} />
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4">
                <button className="bg-slate-50 text-slate-600 py-4 rounded-2xl font-black text-xs uppercase tracking-widest border border-slate-200/50">False Alarm</button>
                <button className="bg-blue-600 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-200 transition-all">Confirm</button>
              </div>
            </motion.div>
          </section>
        </div>
      </main>
    </div>
  );
}

// Sub-components
function SidebarItem({ icon, label, onClick, active = false }) {
  return (
    <button onClick={onClick} className={`flex items-center gap-4 w-full p-4 rounded-2xl transition-all font-bold ${active ? "bg-blue-600 text-white shadow-xl shadow-blue-100" : "text-slate-400 hover:text-slate-900 hover:bg-slate-50"}`}>
      {icon} <span className="text-sm tracking-tight">{label}</span>
    </button>
  );
}

function InfoCard({ icon, label, value, color="text-slate-900" }) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/50 border border-transparent hover:border-slate-100 transition-all">
      <div className="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center text-blue-600">{icon}</div>
      <div>
        <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">{label}</p>
        <p className={`text-sm font-bold ${color}`}>{value}</p>
      </div>
    </div>
  );
}

