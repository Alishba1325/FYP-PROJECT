// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Menu, Bell, Settings, ShieldAlert } from 'lucide-react';

// export default function Dashboardhome() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [incidents, setIncidents] = useState([]);

//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     if (!token) {
//       navigate('/login');
//       return;
//     }

//     // Fetch user
//     fetch('http://localhost:5000/api/dashboard', {
//       headers: { Authorization: `Bearer ${token}` }
//     })
//       .then(res => res.json())
//       .then(data => setUser(data.user))
//       .catch(() => navigate('/login'));

//     // Fetch incidents
//     fetch('http://localhost:5000/api/incidents')
//       .then(res => res.json())
//       .then(data => setIncidents(data))
//       .catch(err => console.error('Incident fetch error', err));
//   }, [navigate]);

//   const logout = () => {
//     localStorage.removeItem('token');
//     navigate('/login');
//   };

//   const latest = incidents[0];

//   return (
//     <div className="min-h-screen bg-white text-gray-900">
      
//       {/* Top Bar */}
//       <header className="flex items-center justify-between px-6 py-4 border-b">
//         <div className="flex items-center gap-3">
//           <button onClick={() => setMenuOpen(!menuOpen)}>
//             <Menu className="w-6 h-6" />
//           </button>
//           <h1 className="text-xl font-bold flex items-center gap-2">
//             <ShieldAlert className="text-blue-600" />
//             Video Incident Dashboard
//           </h1>
//         </div>

//         <div className="flex items-center gap-4">
//           <Bell className="w-5 h-5" />
//           <Settings className="w-5 h-5" />
//           <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center">
//             {user?.name?.[0] || 'U'}
//           </div>
//         </div>
//       </header>

//       {/* Side Menu */}
//       {menuOpen && (
//         <aside className="absolute top-16 left-0 w-60 bg-white shadow-lg border h-full z-50">
//           <nav className="flex flex-col p-4 gap-4">
//             <button onClick={() => navigate('/dashboard')} className="text-left">Dashboard</button>
//             <button onClick={() => navigate('/incidents')} className="text-left">Incidents History</button>
//             <button onClick={logout} className="text-left text-red-600">Logout</button>
//           </nav>
//         </aside>
//       )}

//       {/* Main Content */}
//       <main className="p-6 grid grid-cols-3 gap-6">

        
//             {/* Video Feed */}
//     <div className="col-span-6 bg-black rounded-xl overflow-hidden shadow">
//       <div className="text-white px-4 py-2 text-sm">
//         INCIDENT VIDEO • {latest?.cameraId || 'CAM-01'}
//       </div>

//       {latest?.videoPath ? (
//         <video
//           controls
//           className="w-full max-h-[400px] bg-black"
//           src={`http://localhost:5000${latest.videoPath}`}
//         />
//       ) : (
//         <div className="text-white text-center py-20">
//           No video available
//         </div>
//       )}
//     </div>
//             {/* Incident Details */}
//     <div className="col-span-6 border rounded-xl p-8 shadow bg-gray-50">
//       <h2 className="font-semibold mb-3">Incident Details</h2>

//       <div className="grid grid-cols-2 gap-4 text-sm">
//         <div>
//           <span className="font-medium">Camera ID:</span> {latest?.cameraId}
//         </div>

//         <div>
//           <span className="font-medium">Status:</span>
//           <span className="ml-2 px-2 py-1 bg-green-100 text-green-700 rounded text-xs">
//             {latest?.status}
//           </span>
//         </div>

//         <div>
//           <span className="font-medium">Confidence: </span>
//           {latest ? Math.round(latest.confidence * 100) : '—'}%
//         </div>

//         <div>
//           <span className="font-medium">Detected At: </span>
//           {latest ? new Date(latest.timestamp).toLocaleString() : '—'}
//         </div>
//       </div>
//     </div>





//       </main>
//     </div>
//   );
// }



// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Menu,
//   Bell,
//   Settings,
//   ShieldAlert,
//   Video,
//   BarChart3,
//   LogOut,
// } from "lucide-react";

// export default function Dashboardhome() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [incidents, setIncidents] = useState([]);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) {
//       navigate("/login");
//       return;
//     }

//     // Fetch user
//     fetch("http://localhost:5000/api/dashboard", {
//       headers: { Authorization: `Bearer ${token}` },
//     })
//       .then((res) => res.json())
//       .then((data) => setUser(data.user))
//       .catch(() => navigate("/login"));

//     // Fetch incidents
//     fetch("http://localhost:5000/api/incidents")
//       .then((res) => res.json())
//       .then((data) => setIncidents(data))
//       .catch(() => {});
//   }, [navigate]);

//   const latest = incidents[0];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-800">

//       {/* HEADER */}
//       <header className="px-6 py-4 flex items-center justify-between bg-white shadow-sm">
//         <div className="flex items-center gap-3">
//           <button onClick={() => setMenuOpen(!menuOpen)}>
//             <Menu className="text-slate-700" />
//           </button>
//           <h1 className="text-xl font-bold text-slate-900">
//             AI Surveillance Dashboard
//           </h1>
//         </div>

//         <div className="flex items-center gap-4">
//           <Bell className="text-slate-600" />
//           <Settings className="text-slate-600" />
//           <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
//             {user?.name?.[0] || "U"}
//           </div>
//         </div>
//       </header>

//       {/* SIDEBAR */}
//       {menuOpen && (
//         <aside className="fixed top-0 left-0 h-full w-64 bg-white shadow-xl z-50 p-6">
//           <nav className="flex flex-col gap-4 text-sm text-slate-700">
//             <button
//               onClick={() => navigate("/dashboard")}
//               className="flex gap-2 items-center hover:text-blue-600"
//             >
//               <ShieldAlert size={18} /> Dashboard
//             </button>

//             <button
//               onClick={() => navigate("/incidents")}
//               className="flex gap-2 items-center hover:text-blue-600"
//             >
//               <Video size={18} /> Incidents
//             </button>

//             <button className="flex gap-2 items-center hover:text-blue-600">
//               <BarChart3 size={18} /> Analytics
//             </button>

//             <button
//               onClick={() => {
//                 localStorage.removeItem("token");
//                 navigate("/login");
//               }}
//               className="flex gap-2 items-center text-red-500"
//             >
//               <LogOut size={18} /> Logout
//             </button>
//           </nav>
//         </aside>
//       )}

//       {/* MAIN */}
//       <main className="px-6 py-8 space-y-6">

//         {/* STATUS CARD */}
//         <div className="bg-white/80 backdrop-blur border border-slate-200 p-5 rounded-2xl shadow-sm">
//           <div className="flex justify-between items-center">
//             <div className="flex items-center gap-2">
//               <ShieldAlert className="text-blue-600" />
//               <span className="font-semibold">System Secure</span>
//             </div>
//             <span className="text-xs px-3 py-1 rounded-full bg-green-100 text-green-600">
//               ● Active
//             </span>
//           </div>

//           <div className="grid grid-cols-2 gap-4 mt-4">
//             <div className="bg-slate-50 p-4 rounded-xl border">
//               <p className="text-xs text-slate-500">Cameras Online</p>
//               <p className="text-xl font-bold">12 / 12</p>
//             </div>
//             <div className="bg-slate-50 p-4 rounded-xl border">
//               <p className="text-xs text-slate-500">Incidents Today</p>
//               <p className="text-xl font-bold">{incidents.length}</p>
//             </div>
//           </div>
//         </div>

//         {/* VIDEO + DETAILS */}
//         <div className="grid grid-cols-3 gap-6">

//           {/* VIDEO */}
//           <div className="col-span-2 rounded-2xl overflow-hidden shadow bg-black relative">
//             {latest?.videoPath ? (
//               <video
//                 controls
//                 className="w-full h-full object-cover"
//                 src={`http://localhost:5000${latest.videoPath}`}
//               />
//             ) : (
//               <div className="text-white text-center py-24">
//                 No Live Video
//               </div>
//             )}

//             <div className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-full text-xs text-slate-700 shadow">
//               ● Live • {latest?.cameraId || "CAM-01"}
//             </div>
//           </div>

//           {/* DETAILS */}
//           <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm">
//             <h2 className="font-semibold mb-4">Incident Details</h2>

//             <div className="space-y-3 text-sm">
//               <p>
//                 <span className="text-slate-500">Camera:</span>{" "}
//                 {latest?.cameraId || "—"}
//               </p>

//               <p>
//                 <span className="text-slate-500">Status:</span>
//                 <span className="ml-2 px-2 py-1 bg-green-100 text-green-600 rounded text-xs">
//                   {latest?.status || "—"}
//                 </span>
//               </p>

//               <p>
//                 <span className="text-slate-500">Confidence:</span>{" "}
//                 {latest ? Math.round(latest.confidence * 100) : "—"}%
//               </p>

//               <p>
//                 <span className="text-slate-500">Detected At:</span>{" "}
//                 {latest
//                   ? new Date(latest.timestamp).toLocaleString()
//                   : "—"}
//               </p>
//             </div>
//           </div>

//         </div>
//       </main>
//     </div>
//   );
// }




// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import {
//   Menu,
//   Bell,
//   ShieldAlert,
//   Video,
//   LogOut,
//   Clock,
//   MapPin,
//   CheckCircle,
//   X,
//   ChevronRight
// } from "lucide-react";

// export default function Dashboardhome() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [incidents, setIncidents] = useState([]);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) return navigate("/login");

//     fetch("http://localhost:5000/api/dashboard", {
//       headers: { Authorization: `Bearer ${token}` },
//     })
//       .then((r) => r.json())
//       .then((d) => setUser(d.user))
//       .catch(() => navigate("/login"));

//     fetch("http://localhost:5000/api/incidents")
//       .then((r) => r.json())
//       .then((d) => setIncidents(d))
//       .catch(() => {});
//   }, [navigate]);

//   const latest = incidents[0];

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans">
      
//       {/* HEADER */}
//       <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-md border-b border-slate-200">
//         <div className="max-w-7xl mx-auto h-16 px-6 flex items-center justify-between">
//           <div className="flex items-center gap-4">
//             <button 
//               onClick={() => setMenuOpen(true)}
//               className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
//             >
//               <Menu size={20} className="text-slate-600" />
//             </button>
//             <div className="flex items-center gap-2">
//               <div className="bg-blue-600 p-1.5 rounded-lg">
//                 <ShieldAlert className="text-white" size={18} />
//               </div>
//               <h1 className="font-bold text-lg tracking-tight text-slate-800">
//                 Guardian<span className="text-blue-600">AI</span>
//               </h1>
//             </div>
//           </div>

//           <div className="flex items-center gap-4">
//             <button className="relative p-2 hover:bg-slate-100 rounded-full transition-colors">
//               <Bell size={20} className="text-slate-600" />
//               <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
//             </button>
//             <div className="flex items-center gap-3 pl-2 border-l border-slate-200">
//               <div className="hidden sm:block text-right">
//                 <p className="text-xs font-semibold">{user?.name || "User"}</p>
//                 <p className="text-[10px] text-slate-500">Administrator</p>
//               </div>
//               <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 text-white flex items-center justify-center font-bold shadow-sm">
//                 {user?.name?.[0] || "U"}
//               </div>
//             </div>
//           </div>
//         </div>
//       </header>

//       {/* SIDEBAR OVERLAY */}
//       {menuOpen && (
//         <div className="fixed inset-0 z-50 flex">
//           <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setMenuOpen(false)} />
//           <aside className="relative w-72 h-full bg-white shadow-2xl p-6 flex flex-col animate-in slide-in-from-left duration-300">
//             <div className="flex items-center justify-between mb-10">
//               <h2 className="font-bold text-xl">Menu</h2>
//               <button onClick={() => setMenuOpen(false)} className="p-2 hover:bg-slate-100 rounded-lg">
//                 <X size={20} />
//               </button>
//             </div>
            
//             <nav className="space-y-2 flex-1">
//               <SidebarItem icon={<ShieldAlert size={19}/>} label="Dashboard" onClick={() => navigate("/dashboard")} active />
//               <SidebarItem icon={<Video size={19}/>} label="Live Incidents" onClick={() => navigate("/incidents")} />
//             </nav>

//             <button
//               onClick={() => {
//                 localStorage.removeItem("token");
//                 navigate("/login");
//               }}
//               className="flex items-center gap-3 p-3 w-full text-red-500 hover:bg-red-50 rounded-xl transition-colors font-medium"
//             >
//               <LogOut size={19} /> Logout
//             </button>
//           </aside>
//         </div>
//       )}

//       {/* MAIN CONTENT */}
//       <main className="max-w-7xl mx-auto p-4 lg:p-8">
        
//         <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 items-start">
          
//           {/* LEFT COLUMN: VIDEO (7/12) */}
//           <section className="lg:col-span-7 w-full">
//             <div className="bg-white p-3 rounded-[2rem] shadow-xl shadow-slate-200/50 border border-slate-100">
//               <div className="relative aspect-video max-h-[500px] bg-slate-900 rounded-[1.5rem] overflow-hidden group">
//                 {latest?.videoPath ? (
//                   <video
//                     controls
//                     autoPlay
//                     muted
//                     className="w-full h-full object-cover"
//                     src={`http://localhost:5000${latest.videoPath}`}
//                   />
//                 ) : (
//                   <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 gap-3">
//                     <Video size={48} className="opacity-20" />
//                     <p className="text-sm font-medium">Waiting for video feed...</p>
//                   </div>
//                 )}
                
//                 <div className="absolute top-4 left-4">
//                   <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full text-white text-[10px] font-bold uppercase tracking-widest border border-white/20">
//                     <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
//                     Live Feed • {latest?.cameraId || "CAM_01"}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </section>

//           {/* RIGHT COLUMN: DETAILS (5/12) */}
//           <section className="lg:col-span-5 w-full space-y-6">
            
//             {/* INCIDENT CARD */}
//             <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100">
//               <div className="flex justify-between items-start mb-6">
//                 <div>
//                   <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-2 py-1 rounded">Security Alert</span>
//                   <h2 className="font-bold text-2xl mt-2">Incident Analysis</h2>
//                 </div>
//                 <div className="flex flex-col items-end">
//                   <div className="text-2xl font-black text-blue-600">
//                     {latest ? Math.round(latest.confidence * 100) : "0"}%
//                   </div>
//                   <span className="text-[10px] text-slate-400 font-medium uppercase">Confidence</span>
//                 </div>
//               </div>

//               <div className="grid grid-cols-1 gap-4">
//                 <DetailRow 
//                   icon={<Clock size={16} className="text-slate-400" />} 
//                   label="Detected At" 
//                   value={latest ? new Date(latest.timestamp).toLocaleString() : "—"} 
//                 />
//                 <DetailRow 
//                   icon={<MapPin size={16} className="text-slate-400" />} 
//                   label="Location" 
//                   value="Main Warehouse – Zone 3 (North Entrance)" 
//                 />
//                 <DetailRow 
//                   icon={<Video size={16} className="text-slate-400" />} 
//                   label="Camera Source" 
//                   value={latest?.cameraId || "Not Assigned"} 
//                 />
//               </div>

//               <div className="mt-8 pt-6 border-t border-slate-50 flex gap-3">
//                 <button className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-3.5 rounded-2xl font-bold text-sm transition-all active:scale-95">
//                   Ignore
//                 </button>
//                 <button className="flex-[2] bg-blue-600 hover:bg-blue-700 text-white py-3.5 rounded-2xl font-bold text-sm shadow-lg shadow-blue-200 transition-all active:scale-95 flex items-center justify-center gap-2">
//                   <CheckCircle size={18} /> Resolve Incident
//                 </button>
//               </div>
//             </div>

//             {/* ADDITIONAL CONTEXT */}
//             <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-[2rem] text-white shadow-lg">
//               <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
//                 <ShieldAlert size={16} className="text-blue-400" />
//                 Security Protocol
//               </h3>
//               <p className="text-xs text-slate-300 leading-relaxed">
//                 Motion detected outside standard hours. AI flagged unauthorized personnel movement. 
//                 Protocol 42-B initiated: All exits logged and recording secured.
//               </p>
//             </div>

//           </section>
//         </div>
//       </main>

//       {/* MOBILE ACTION BAR (Only shows on small screens) */}
//       <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t p-4 z-40">
//         <button className="w-full bg-blue-600 text-white h-14 rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2">
//            Take Action <ChevronRight size={18}/>
//         </button>
//       </div>

//     </div>
//   );
// }

// // Helper Components for cleaner code
// function SidebarItem({ icon, label, onClick, active = false }) {
//   return (
//     <button
//       onClick={onClick}
//       className={`flex items-center gap-3 w-full p-3.5 rounded-xl transition-all font-medium ${
//         active 
//         ? "bg-blue-50 text-blue-600" 
//         : "text-slate-600 hover:bg-slate-50"
//       }`}
//     >
//       {icon}
//       <span className="text-sm">{label}</span>
//     </button>
//   );
// }

// function DetailRow({ icon, label, value }) {
//   return (
//     <div className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
//       <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
//         {icon}
//       </div>
//       <div>
//         <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tight">{label}</p>
//         <p className="text-sm font-semibold text-slate-700">{value}</p>
//       </div>
//     </div>
//   );
// }


// import React, { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion"; // For animations
// import {
//   Menu, Bell, ShieldAlert, Video, LogOut, Clock,
//   MapPin, CheckCircle, X, ChevronRight, Activity, Eye
// } from "lucide-react";

// export default function Dashboardhome() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [incidents, setIncidents] = useState([]);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) return navigate("/login");

//     fetch("http://localhost:5000/api/dashboard", {
//       headers: { Authorization: `Bearer ${token}` },
//     })
//       .then((r) => r.json())
//       .then((d) => setUser(d.user))
//       .catch(() => navigate("/login"));

//     fetch("http://localhost:5000/api/incidents")
//       .then((r) => r.json())
//       .then((d) => setIncidents(d))
//       .catch(() => {});
//   }, [navigate]);

//   const latest = incidents[0];
//   const confidenceScore = latest ? Math.round(latest.confidence * 100) : 0;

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
//                 <SidebarItem icon={<Eye size={20}/>} label="Camera Feeds" onClick={() => {}} />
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
//                     <div className="relative">
//                       <Video size={64} className="opacity-20 animate-pulse" />
//                     </div>
//                     <p className="mt-4 font-mono text-xs tracking-widest uppercase">Connecting to secure stream...</p>
//                   </div>
//                 )}
                
//                 {/* HUD Overlay */}
//                 <div className="absolute inset-0 pointer-events-none border-[20px] border-white/5 opacity-50" />
//                 <div className="absolute top-6 left-6 flex items-center gap-3">
//                   <div className="flex items-center gap-2 bg-red-600/90 backdrop-blur-xl px-4 py-2 rounded-full text-white text-[10px] font-black uppercase tracking-[0.2em]">
//                     <span className="w-2 h-2 bg-white rounded-full animate-ping"></span>
//                     Live Feed
//                   </div>
//                   <div className="bg-black/40 backdrop-blur-md px-4 py-2 rounded-full text-white text-[10px] font-bold border border-white/10 uppercase">
//                     {latest?.cameraId || "STREAM_01"}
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
//               {/* Decorative background element */}
//               <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-50 rounded-full blur-3xl opacity-60" />

//               <div className="flex justify-between items-start mb-10">
//                 <div>
//                   <h2 className="font-black text-3xl tracking-tighter text-slate-800 italic">ANALYSIS</h2>
//                   <p className="text-blue-600 text-[10px] font-black uppercase tracking-[0.3em] mt-1">Real-time AI Logic</p>
//                 </div>
//                 <div className="text-right">
//                   <div className="text-4xl font-black text-slate-900 leading-none">{confidenceScore}%</div>
//                   <div className="w-full h-1.5 bg-slate-100 rounded-full mt-2 overflow-hidden">
//                     <motion.div 
//                       initial={{ width: 0 }} animate={{ width: `${confidenceScore}%` }}
//                       className="h-full bg-blue-600 rounded-full shadow-[0_0_10px_rgba(37,99,235,0.4)]"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <div className="space-y-3">
//                 <InfoCard icon={<Clock size={18} />} label="System Timestamp" value={latest ? new Date(latest.timestamp).toLocaleTimeString() : "00:00:00"} />
//                 <InfoCard icon={<MapPin size={18} />} label="Incident Sector" value="Zone 3 - North Wing" />
//                 <InfoCard icon={<ShieldAlert size={18} />} label="Threat Level" value="Level 2 (Unauthorized Access)" color="text-orange-500" />
//               </div>

//               <div className="mt-10 grid grid-cols-2 gap-4">
//                 <motion.button 
//                   whileHover={{ y: -2 }} whileTap={{ scale: 0.95 }}
//                   className="bg-slate-50 text-slate-600 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-slate-100 transition-all border border-slate-200/50"
//                 >
//                   False Alarm
//                 </motion.button>
//                 <motion.button 
//                   whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.95 }}
//                   className="bg-blue-600 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-200 transition-all flex items-center justify-center gap-2"
//                 >
//                   Confirm <CheckCircle size={16} />
//                 </motion.button>
//               </div>
//             </motion.div>

//             {/* AI Summary Card */}
//             <motion.div 
//               initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.2 }}
//               className="bg-slate-900 p-8 rounded-[2.5rem] text-white shadow-2xl shadow-blue-900/20"
//             >
//               <div className="flex items-center gap-3 mb-4">
//                 <div className="p-2 bg-blue-500/20 rounded-lg">
//                   <Activity size={18} className="text-blue-400" />
//                 </div>
//                 <span className="font-bold text-sm tracking-widest uppercase">System Summary</span>
//               </div>
//               <p className="text-slate-400 text-sm leading-relaxed font-medium italic">
//                 "AI detected human-shaped motion near Sector-3 perimeter. Heat signatures verified. Dispatching local security alert..."
//               </p>
//             </motion.div>

//           </section>
//         </div>
//       </main>

//       {/* Floating Action Button (Mobile Only) */}
//       <div className="lg:hidden fixed bottom-6 left-6 right-6 z-40">
//         <motion.button 
//           whileTap={{ scale: 0.9 }}
//           className="w-full bg-blue-600 text-white h-16 rounded-3xl font-black text-sm uppercase tracking-widest shadow-2xl shadow-blue-500/40 border-2 border-white/20 flex items-center justify-center gap-3"
//         >
//           Secure Area <ChevronRight size={20}/>
//         </motion.button>
//       </div>

//     </div>
//   );
// }

// // Reusable Sub-components
// function SidebarItem({ icon, label, onClick, active = false }) {
//   return (
//     <motion.button
//       whileHover={{ x: 5 }}
//       onClick={onClick}
//       className={`flex items-center gap-4 w-full p-4 rounded-2xl transition-all font-bold ${
//         active 
//         ? "bg-blue-600 text-white shadow-xl shadow-blue-100" 
//         : "text-slate-400 hover:text-slate-900 hover:bg-slate-50"
//       }`}
//     >
//       {icon}
//       <span className="text-sm tracking-tight">{label}</span>
//     </motion.button>
//   );
// }

// function InfoCard({ icon, label, value, color="text-slate-900" }) {
//   return (
//     <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50/50 hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-slate-100 group">
//       <div className="w-11 h-11 rounded-xl bg-white shadow-sm flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
//         {icon}
//       </div>
//       <div>
//         <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest leading-none mb-1">{label}</p>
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


import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu, Bell, ShieldAlert, Video, LogOut, Clock,
  MapPin, CheckCircle, X, ChevronRight, Activity, Eye, Loader2
} from "lucide-react";

export default function Dashboardhome() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [incidents, setIncidents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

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
        } else {
          navigate("/login");
        }

        if (incidentsRes.ok) {
          const incidentData = await incidentsRes.json();

          // ✅ ADD THIS LINE
          console.log("Incidents", incidentData);

          setIncidents(incidentData);
        }
      } catch (error) {
        console.error("Fetch error:", error);
      } finally {
        setTimeout(() => setIsLoading(false), 800);
      }
    };

    fetchData();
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
          
          {/* LEFT: VIDEO FEED */}
          <motion.section 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-8 group"
          >
            <div className="relative bg-white p-2 sm:p-4 rounded-[2.5rem] shadow-2xl shadow-blue-900/5 border border-white">
              <div className="relative aspect-video bg-slate-900 rounded-[2rem] overflow-hidden shadow-inner">
                {latest?.videoPath ? (
                  <video
                    controls autoPlay muted loop
                    className="w-full h-full object-cover"
                    src={`http://localhost:5000${latest.videoPath}`}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center bg-slate-950 text-slate-500">
                    <Video size={64} className="opacity-20 animate-pulse" />
                    <p className="mt-4 font-mono text-xs tracking-widest uppercase">Connecting to secure stream...</p>
                  </div>
                )}
                
                <div className="absolute top-6 left-6 flex items-center gap-3">
                  <div className="flex items-center gap-2 bg-red-600/90 backdrop-blur-xl px-4 py-2 rounded-full text-white text-[10px] font-black uppercase tracking-[0.2em]">
                    <span className="w-2 h-2 bg-white rounded-full animate-ping"></span>
                    Live Feed
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          {/* RIGHT: ANALYTICS */}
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
                <InfoCard icon={<ShieldAlert size={18} />} label="Threat Level" value="Level 2 (High)" color="text-orange-500" />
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

// Reusable components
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
