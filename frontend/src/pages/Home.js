
// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// export default function Home() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     if (!token) {
//       // Token nahi → login page redirect
//       navigate('/login');
//     } else {
//       // Optional: Token ke saath backend se user info fetch kar sakte ho
//       fetch('http://localhost:5000/api/dashboard', {
//         headers: { Authorization: `Bearer ${token}` }
//       })
//       .then(res => res.json())
//       .then(data => setUser(data.user))
//       .catch(err => {
//         console.error('Error fetching dashboard:', err);
//         localStorage.removeItem('token'); // Invalid token → logout
//         navigate('/login');
//       });
//     }
//   }, [navigate]);

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-[#0d1114] text-white">
//       <h1 className="text-3xl font-bold mb-4">Welcome to the Home Dashboard!</h1>
//       {user ? (
//         <p className="text-gray-300">Logged in as: {user.name || user.email}</p>
//       ) : (
//         <p className="text-gray-500">Loading user info...</p>
//       )}
//     </div>
//   );
// // }

//This was working fine I am commenting to 
// import React, { useEffect, useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// export default function Home() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);

//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     if (!token) {
//       navigate('/login'); // Token nahi → login
//     } else {
//       fetch('http://localhost:5000/api/dashboard', {
//         headers: { Authorization: `Bearer ${token}` }
//       })
//       .then(res => res.json())
//       .then(data => setUser(data.user))
//       .catch(err => {
//         console.error('Error fetching dashboard:', err);
//         localStorage.removeItem('token');
//         navigate('/login');
//       });
//     }
//   }, [navigate]);

//   const handleLogout = () => {
//     localStorage.removeItem('token'); // Token remove
//     navigate('/'); // Landing page redirect
//   };

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-[#0d1114] text-white">
//       <h1 className="text-3xl font-bold mb-4">Welcome to the Home Dashboard!</h1>
//       {user ? (
//         <p className="text-gray-300 mb-4">Logged in as: {user.name || user.email}</p>
//       ) : (
//         <p className="text-gray-500 mb-4">Loading user info...</p>
//       )}
//       <button
//         onClick={handleLogout}
//         className="px-6 py-2 bg-[#00baff] text-black font-semibold rounded-lg hover:bg-[#00a6e0] transition"
//       >
//         Logout
//       </button>
//     </div>
//   );
// }

//I am adding this:


// import React, { useEffect, useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { motion } from "framer-motion";
// import { 
//   LayoutDashboard, History, LogOut, User, 
//   ShieldCheck, Activity, Camera, Bell 
// } from "lucide-react";

// export default function Home() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const token = localStorage.getItem('token');
//     if (!token) {
//       navigate('/login');
//     } else {
//       fetch('http://localhost:5000/api/dashboard', {
//         headers: { Authorization: `Bearer ${token}` }
//       })
//         .then(res => res.json())
//         .then(data => {
//           setUser(data.user);
//           setLoading(false);
//         })
//         .catch(() => {
//           localStorage.removeItem('token');
//           navigate('/login');
//         });
//     }
//   }, [navigate]);

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     navigate('/login');
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
//         <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans">
      
//       {/* 🔹 Top Glassmorphic Navbar */}
//       <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-slate-200 px-6 py-4">
//         <div className="max-w-7xl mx-auto flex items-center justify-between">
//           <div className="flex items-center gap-2">
//             <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-200">
//               <ShieldCheck className="text-white" size={20} />
//             </div>
//             <span className="font-black text-xl tracking-tighter italic">SENTINEL AI</span>
//           </div>

//           <div className="flex items-center gap-4">
//             <div className="hidden sm:block text-right">
//               <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Operator</p>
//               <p className="text-sm font-bold text-slate-700">{user?.name || "System Admin"}</p>
//             </div>
//             <button onClick={handleLogout} className="p-2 hover:bg-red-50 text-red-500 rounded-full transition-colors">
//               <LogOut size={20} />
//             </button>
//           </div>
//         </div>
//       </nav>

//       <main className="max-w-7xl mx-auto p-6 sm:p-10">
        
//         {/* 🔹 Welcome Header */}
//         <header className="mb-10">
//           <motion.h2 
//             initial={{ opacity: 0, x: -20 }} 
//             animate={{ opacity: 1, x: 0 }}
//             className="text-4xl font-black text-slate-900 tracking-tight"
//           >
//             Welcome Back, <span className="text-blue-600">{user?.name?.split(' ')[0] || 'User'}!</span>
//           </motion.h2>
//           <p className="text-slate-500 font-medium">System status: <span className="text-emerald-500">Active & Monitoring</span></p>
//         </header>

//         {/* 🔹 Quick Stats Grid */}
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
//           <StatCard icon={<Camera size={24}/>} label="Active Cameras" value="12" color="blue" />
//           <StatCard icon={<Activity size={24}/>} label="Threats Prevented" value="148" color="emerald" />
//           <StatCard icon={<Bell size={24}/>} label="Recent Alerts" value="03" color="orange" />
//         </div>

//         {/* 🔹 Navigation Cards */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
//           {/* Dashboard Quick Access */}
//           <motion.div 
//             whileHover={{ y: -5 }}
//             className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group"
//           >
//             <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
//               <LayoutDashboard size={28} />
//             </div>
//             <h3 className="text-2xl font-black text-slate-900 mb-2 italic">LIVE MONITORING</h3>
//             <p className="text-slate-500 mb-6">Access real-time camera feeds and AI-powered motion tracking system.</p>
//             <Link to="/dashboard" className="inline-flex items-center gap-2 font-bold text-sm text-blue-600 uppercase tracking-widest">
//               Launch Dashboard →
//             </Link>
//           </motion.div>

//           {/* History Quick Access */}
//           <motion.div 
//             whileHover={{ y: -5 }}
//             className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group"
//           >
//             <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:bg-blue-600 transition-colors">
//               <History size={28} />
//             </div>
//             <h3 className="text-2xl font-black text-slate-900 mb-2 italic">INCIDENT ARCHIVE</h3>
//             <p className="text-slate-500 mb-6">Review past security breaches, export PDF reports, and manage logs.</p>
//             <Link to="/incidents" className="inline-flex items-center gap-2 font-bold text-sm text-slate-900 uppercase tracking-widest">
//               View History →
//             </Link>
//           </motion.div>

//         </div>
//       </main>
//     </div>
//   );
// }

// // Helper Component for Stats
// function StatCard({ icon, label, value, color }) {
//   const colors = {
//     blue: "bg-blue-50 text-blue-600",
//     emerald: "bg-emerald-50 text-emerald-600",
//     orange: "bg-orange-50 text-orange-600"
//   };

//   return (
//     <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-5">
//       <div className={`p-4 rounded-2xl ${colors[color]}`}>
//         {icon}
//       </div>
//       <div>
//         <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{label}</p>
//         <p className="text-2xl font-black text-slate-900">{value}</p>
//       </div>
//     </div>
//   );
// }


import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from "framer-motion"; // AnimatePresence for alerts
import { 
  LayoutDashboard, History, LogOut, User, 
  ShieldCheck, Activity, Camera, Bell, AlertTriangle 
} from "lucide-react";

export default function Home() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // 🔹 Real-time States
  const [recentIncidents, setRecentIncidents] = useState([]);
  const [newIncidentAlert, setNewIncidentAlert] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    } else {
      // User Profile Fetch
      fetch('http://localhost:5000/api/dashboard', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => res.json())
        .then(data => {
          setUser(data.user);
          setLoading(false);
        })
        .catch(() => {
          localStorage.removeItem('token');
          navigate('/login');
        });
    }
  }, [navigate]);

  // 🔹 Real-time Polling for Incidents
  useEffect(() => {
    const fetchIncidents = () => {
      fetch('http://localhost:5000/api/incidents')
        .then(res => res.json())
        .then(data => {
          // Agar database mein naya incident aaya hai jo pehle nahi tha
          if (recentIncidents.length > 0 && data.length > recentIncidents.length) {
            const latest = data[0];
            setNewIncidentAlert(latest);
            
            // 5 second baad notification hide kar do
            setTimeout(() => setNewIncidentAlert(null), 5000);
          }
          setRecentIncidents(data);
        })
        .catch(err => console.error("Error fetching incidents:", err));
    };

    fetchIncidents(); // Initial fetch
    const interval = setInterval(fetchIncidents, 5000); // Polling every 5 seconds
    
    return () => clearInterval(interval);
  }, [recentIncidents]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans">
      
      {/* 🔹 Real-time Floating Notification */}
      <AnimatePresence>
        {newIncidentAlert && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 20 }}
            exit={{ opacity: 0, y: -50 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] bg-red-600 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 border-2 border-red-400"
          >
            <AlertTriangle className="animate-pulse" />
            <div>
              <p className="font-black text-sm uppercase tracking-wider">Violence Detected!</p>
              <p className="text-xs opacity-90">Camera: {newIncidentAlert.cameraId || 'CAM_01'}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 border-b border-slate-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-200">
              <ShieldCheck className="text-white" size={20} />
            </div>
            <span className="font-black text-xl tracking-tighter italic">SENTINEL AI</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Operator</p>
              <p className="text-sm font-bold text-slate-700">{user?.name || "System Admin"}</p>
            </div>
            <button onClick={handleLogout} className="p-2 hover:bg-red-50 text-red-500 rounded-full transition-colors">
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6 sm:p-10">
        <header className="mb-10">
          <motion.h2 initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="text-4xl font-black text-slate-900 tracking-tight">
            Welcome Back, <span className="text-blue-600">{user?.name?.split(' ')[0] || 'User'}!</span>
          </motion.h2>
          <p className="text-slate-500 font-medium flex items-center gap-2">
            System status: 
            <span className="flex items-center gap-1 text-emerald-500">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span> Active
            </span>
          </p>
        </header>

        {/* 🔹 Quick Stats Grid (Dynamically updated) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <StatCard icon={<Camera size={24}/>} label="Active Cameras" value="12" color="blue" />
          <StatCard icon={<Activity size={24}/>} label="Threats Prevented" value={148 + recentIncidents.length} color="emerald" />
          <StatCard 
            icon={<Bell size={24} className={recentIncidents.length > 0 ? "animate-bounce" : ""}/>} 
            label="Recent Alerts" 
            value={recentIncidents.length.toString().padStart(2, '0')} 
            color="orange" 
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <LayoutDashboard size={28} />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2 italic">LIVE MONITORING</h3>
            <p className="text-slate-500 mb-6">Access real-time camera feeds and AI-powered motion tracking system.</p>
            <Link to="/dashboard" className="inline-flex items-center gap-2 font-bold text-sm text-blue-600 uppercase tracking-widest">
              Launch Dashboard →
            </Link>
          </motion.div>

          <motion.div whileHover={{ y: -5 }} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
            <div className="w-14 h-14 bg-slate-900 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:bg-blue-600 transition-colors">
              <History size={28} />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2 italic">INCIDENT ARCHIVE</h3>
            <p className="text-slate-500 mb-6">Review past security breaches, export PDF reports, and manage logs.</p>
            <Link to="/incidents" className="inline-flex items-center gap-2 font-bold text-sm text-slate-900 uppercase tracking-widest">
              View History →
            </Link>
          </motion.div>
        </div>
      </main>
    </div>
  );
}

function StatCard({ icon, label, value, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-600",
    emerald: "bg-emerald-50 text-emerald-600",
    orange: "bg-orange-50 text-orange-600"
  };

  return (
    <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center gap-5">
      <div className={`p-4 rounded-2xl ${colors[color]}`}>
        {icon}
      </div>
      <div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">{label}</p>
        <p className="text-2xl font-black text-slate-900">{value}</p>
      </div>
    </div>
  );
}