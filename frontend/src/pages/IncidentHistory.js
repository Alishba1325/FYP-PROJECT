// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const IncidentHistory = () => {
//   const [incidents, setIncidents] = useState([]);

//   useEffect(() => {
//     fetchIncidents();
//   }, []);

//   const fetchIncidents = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/incidents");
//       setIncidents(res.data);
//     } catch (error) {
//       console.error("Failed to fetch incidents", error);
//     }
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Incident History</h2>

//       {incidents.length === 0 ? (
//         <p>No incidents recorded.</p>
//       ) : (
//         incidents.map((incident) => (
//           <div
//             key={incident._id}
//             style={{
//               border: "1px solid #f80101ff",
//               marginBottom: "15px",
//               padding: "15px",
//               borderRadius: "8px"
//             }}
//           >
//             <p><strong>Camera:</strong> {incident.cameraId}</p>
//             <p><strong>Event:</strong> {incident.eventType}</p>
//             <p><strong>Confidence:</strong> {incident.confidence}</p>
//             <p><strong>Time:</strong> {new Date(incident.timestamp).toLocaleString()}</p>

//             {incident.videoPath && (
//               <video width="400" controls>
//                 <source src={incident.videoPath} type="video/mp4" />
//                 Your browser does not support video.
//               </video>
//             )}
//           </div>
//         ))
//       )}
//     </div>
//   );
// };

// export default IncidentHistory;


// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { motion, AnimatePresence } from "framer-motion";
// import jsPDF from "jspdf";
// import "jspdf-autotable";
// import { 
//   Calendar, ShieldAlert, Video, Search, Filter, 
//   ChevronRight, PlayCircle, Clock, FileDown, Trash2,
//   AlertCircle
// } from "lucide-react";

// const IncidentHistory = () => {
//   const [incidents, setIncidents] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [searchQuery, setSearchQuery] = useState("");

//   useEffect(() => {
//     fetchIncidents();
//   }, []);

//   const fetchIncidents = async () => {
//     try {
//       const res = await axios.get("http://localhost:5000/api/incidents");
//       setIncidents(res.data);
//     } catch (error) {
//       console.error("Failed to fetch incidents", error);
//     } finally {
//       setTimeout(() => setLoading(false), 600);
//     }
//   };

//   // PDF Export Logic
//   const exportPDF = () => {
//     const doc = new jsPDF();
//     doc.setFontSize(18);
//     doc.text("SENTINEL AI - Security Audit Report", 14, 22);
//     doc.setFontSize(11);
//     doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 30);

//     const tableColumn = ["Camera ID", "Event Type", "Confidence", "Timestamp"];
//     const tableRows = [];

//     incidents.forEach(incident => {
//       const incidentData = [
//         incident.cameraId,
//         incident.eventType || "Breach",
//         `${Math.round(incident.confidence * 100)}%`,
//         new Date(incident.timestamp).toLocaleString(),
//       ];
//       tableRows.push(incidentData);
//     });

//     doc.autoTable(tableColumn, tableRows, { startY: 40 });
//     doc.save(`Security_Report_${new Date().getTime()}.pdf`);
//   };

//   // Delete Logic
//   const deleteIncident = async (id) => {
//     if (window.confirm("Are you sure you want to delete this log? This action cannot be undone.")) {
//       try {
//         await axios.delete(`http://localhost:5000/api/incidents/${id}`);
//         setIncidents(incidents.filter(inc => inc._id !== id));
//       } catch (error) {
//         alert("Failed to delete incident.");
//       }
//     }
//   };

//   const filteredIncidents = incidents.filter(inc => 
//     inc.cameraId.toLowerCase().includes(searchQuery.toLowerCase())
//   );

//   return (
//     <div className="min-h-screen bg-[#F8FAFC] p-4 sm:p-8">
//       {/* HEADER */}
//       <header className="max-w-7xl mx-auto mb-10">
//         <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
//           <div>
//             <div className="flex items-center gap-3 mb-2">
//               <div className="p-2.5 bg-blue-600 rounded-2xl shadow-lg shadow-blue-200">
//                 <ShieldAlert className="text-white" size={24} />
//               </div>
//               <h1 className="text-3xl font-black text-slate-900 tracking-tighter italic">
//                 INCIDENT ARCHIVE
//               </h1>
//             </div>
//             <p className="text-slate-400 font-medium ml-1">Secure audit logs for AI-detected anomalies</p>
//           </div>

//           <div className="flex flex-wrap items-center gap-3">
//             <div className="relative flex-1 min-w-[240px]">
//               <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
//               <input 
//                 type="text" 
//                 placeholder="Search Camera ID..." 
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium text-sm"
//               />
//             </div>
//             <button 
//               onClick={exportPDF}
//               className="flex items-center gap-2 px-5 py-3 bg-slate-900 text-white rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
//             >
//               <FileDown size={18} /> Export Report
//             </button>
//           </div>
//         </div>
//       </header>

//       {/* MAIN CONTENT */}
//       <main className="max-w-7xl mx-auto">
//         {loading ? (
//           <div className="flex flex-col items-center justify-center h-80">
//             <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
//             <p className="mt-4 text-slate-400 font-black text-[10px] tracking-[0.3em] uppercase">Decrypting Archives...</p>
//           </div>
//         ) : filteredIncidents.length === 0 ? (
//           <div className="bg-white rounded-[3rem] p-24 text-center border border-slate-100 shadow-sm">
//             <AlertCircle size={48} className="mx-auto text-slate-200 mb-4" />
//             <h3 className="text-xl font-bold text-slate-400 italic">No matching records found.</h3>
//           </div>
//         ) : (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             <AnimatePresence>
//               {filteredIncidents.map((incident, index) => (
//                 <motion.div
//                   key={incident._id}
//                   layout
//                   initial={{ opacity: 0, scale: 0.9 }}
//                   animate={{ opacity: 1, scale: 1 }}
//                   exit={{ opacity: 0, scale: 0.5 }}
//                   transition={{ delay: index * 0.05 }}
//                   className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-900/10 transition-all border border-slate-100 group"
//                 >
//                   {/* VIDEO SECTION */}
//                   <div className="relative aspect-video bg-slate-950 overflow-hidden">
//                     {incident.videoPath ? (
//                       <video 
//                         className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity"
//                         src={`http://localhost:5000${incident.videoPath}`}
//                       />
//                     ) : (
//                       <div className="flex items-center justify-center h-full text-slate-700 font-mono text-[10px]">NO_SIGNAL_RECOVERY</div>
//                     )}
//                     <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent pointer-events-none" />
                    
//                     <button 
//                       onClick={() => deleteIncident(incident._id)}
//                       className="absolute top-4 right-4 p-2.5 bg-white/10 backdrop-blur-md hover:bg-red-500 text-white rounded-xl transition-all opacity-0 group-hover:opacity-100"
//                     >
//                       <Trash2 size={16} />
//                     </button>

//                     <div className="absolute top-4 left-4 flex items-center gap-2">
//                       <span className="px-3 py-1 bg-blue-600 text-white text-[9px] font-black uppercase tracking-widest rounded-lg shadow-lg">
//                         {incident.eventType || "Detection"}
//                       </span>
//                     </div>
//                   </div>

//                   {/* DETAILS SECTION */}
//                   <div className="p-8">
//                     <div className="flex justify-between items-start mb-6">
//                       <div>
//                         <h4 className="font-black text-slate-900 text-xl tracking-tighter uppercase italic">
//                           {incident.cameraId}
//                         </h4>
//                         <div className="flex items-center gap-1.5 text-blue-600 mt-1">
//                           <Clock size={12} className="animate-pulse" />
//                           <span className="text-[10px] font-black uppercase tracking-widest">
//                             {new Date(incident.timestamp).toLocaleTimeString()}
//                           </span>
//                         </div>
//                       </div>
//                       <div className="text-right">
//                         <div className="text-2xl font-black text-slate-900">{Math.round(incident.confidence * 100)}%</div>
//                         <div className="text-[9px] font-black text-slate-300 uppercase tracking-tighter">Confidence</div>
//                       </div>
//                     </div>

//                     <div className="space-y-3 bg-slate-50 p-5 rounded-[1.5rem] border border-slate-100">
//                       <div className="flex items-center justify-between text-xs">
//                         <span className="text-slate-400 font-bold uppercase tracking-tighter">Date</span>
//                         <span className="font-black text-slate-700">{new Date(incident.timestamp).toLocaleDateString()}</span>
//                       </div>
//                       <div className="flex items-center justify-between text-xs">
//                         <span className="text-slate-400 font-bold uppercase tracking-tighter">System ID</span>
//                         <span className="font-mono text-[10px] text-slate-400">#{incident._id.slice(-6).toUpperCase()}</span>
//                       </div>
//                     </div>

//                     <button className="w-full mt-6 py-4 bg-white border-2 border-slate-100 hover:border-blue-600 hover:text-blue-600 rounded-[1.5rem] text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 active:scale-95">
//                       Review Full Capture <ChevronRight size={14} />
//                     </button>
//                   </div>
//                 </motion.div>
//               ))}
//             </AnimatePresence>
//           </div>
//         )}
//       </main>
//     </div>
//   );
// };

// export default IncidentHistory;


import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable"; // FIX: autoTable ko name ke saath import kiya
import { 
  Calendar, ShieldAlert, Video, Search, Filter, 
  ChevronRight, PlayCircle, Clock, FileDown, Trash2,
  AlertCircle
} from "lucide-react";

const IncidentHistory = () => {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchIncidents();
  }, []);

  const fetchIncidents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/incidents");
      setIncidents(res.data);
    } catch (error) {
      console.error("Failed to fetch incidents", error);
    } finally {
      setTimeout(() => setLoading(false), 600);
    }
  };

  // ✅ UPDATED PDF Export Logic
  const exportPDF = () => {
    const doc = new jsPDF();
    
    // Title aur Header design
    doc.setFontSize(18);
    doc.text("SENTINEL AI - Security Audit Report", 14, 22);
    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 30);

    // Table Columns aur Rows prepare karna
    const tableColumn = ["Camera ID", "Event Type", "Confidence", "Timestamp"];
    const tableRows = incidents.map(incident => [
      incident.cameraId,
      incident.eventType || "Breach",
      `${Math.round(incident.confidence * 100)}%`,
      new Date(incident.timestamp).toLocaleString(),
    ]);

    // ✅ FIX: autoTable function ko use karne ka sahi tarika
    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 40,
      theme: 'striped',
      headStyles: { fillColor: [37, 99, 235], fontWeight: 'bold' },
      styles: { fontSize: 9 },
      margin: { top: 40 }
    });

    doc.save(`Security_Report_${new Date().getTime()}.pdf`);
  };

  // Delete Logic
  const deleteIncident = async (id) => {
    if (window.confirm("Are you sure you want to delete this log? This action cannot be undone.")) {
      try {
        await axios.delete(`http://localhost:5000/api/incidents/${id}`);
        setIncidents(incidents.filter(inc => inc._id !== id));
      } catch (error) {
        alert("Failed to delete incident.");
      }
    }
  };

  const filteredIncidents = incidents.filter(inc => 
    inc.cameraId.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 sm:p-8">
      {/* HEADER SECTION */}
      <header className="max-w-7xl mx-auto mb-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 bg-blue-600 rounded-2xl shadow-lg shadow-blue-200">
                <ShieldAlert className="text-white" size={24} />
              </div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tighter italic">
                INCIDENT ARCHIVE
              </h1>
            </div>
            <p className="text-slate-400 font-medium ml-1">Secure audit logs for AI-detected anomalies</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 min-w-[240px]">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search Camera ID..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium text-sm shadow-sm"
              />
            </div>
            <button 
              onClick={exportPDF}
              className="flex items-center gap-2 px-5 py-3 bg-slate-900 text-white rounded-2xl font-bold text-xs uppercase tracking-widest hover:bg-slate-800 transition-all shadow-lg active:scale-95"
            >
              <FileDown size={18} /> Export Report
            </button>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="max-w-7xl mx-auto">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-80">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-slate-400 font-black text-[10px] tracking-[0.3em] uppercase">Decrypting Archives...</p>
          </div>
        ) : filteredIncidents.length === 0 ? (
          <div className="bg-white rounded-[3rem] p-24 text-center border border-slate-100 shadow-sm">
            <AlertCircle size={48} className="mx-auto text-slate-200 mb-4" />
            <h3 className="text-xl font-bold text-slate-400 italic">No matching records found.</h3>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredIncidents.map((incident, index) => (
                <motion.div
                  key={incident._id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-900/10 transition-all border border-slate-100 group"
                >
                  {/* VIDEO CONTAINER */}
                  <div className="relative aspect-video bg-slate-950 overflow-hidden">
                    {incident.videoPath ? (
                      <video 
                        className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity"
                        src={`http://localhost:5000${incident.videoPath}`}
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full text-slate-700 font-mono text-[10px]">NO_SIGNAL_RECOVERY</div>
                    )}
                    
                    {/* Action Buttons on Hover */}
                    <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-all translate-y-[-10px] group-hover:translate-y-0">
                      <button 
                        onClick={() => deleteIncident(incident._id)}
                        className="p-2.5 bg-red-500/90 backdrop-blur-md text-white rounded-xl shadow-lg hover:bg-red-600 transition-colors"
                        title="Delete Log"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-blue-600/90 backdrop-blur-md text-white text-[9px] font-black uppercase tracking-widest rounded-lg">
                        {incident.eventType || "Detection"}
                      </span>
                    </div>
                  </div>

                  {/* INFO SECTION */}
                  <div className="p-8">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h4 className="font-black text-slate-900 text-xl tracking-tighter uppercase italic">
                          {incident.cameraId}
                        </h4>
                        <div className="flex items-center gap-1.5 text-blue-600 mt-1">
                          <Clock size={12} className="animate-pulse" />
                          <span className="text-[10px] font-black uppercase tracking-widest">
                            {new Date(incident.timestamp).toLocaleTimeString()}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-black text-slate-900">{Math.round(incident.confidence * 100)}%</div>
                        <div className="text-[9px] font-black text-slate-300 uppercase tracking-tighter">Confidence</div>
                      </div>
                    </div>

                    <div className="space-y-3 bg-slate-50 p-5 rounded-[1.5rem] border border-slate-100">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400 font-bold uppercase tracking-tighter">Date</span>
                        <span className="font-black text-slate-700">{new Date(incident.timestamp).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400 font-bold uppercase tracking-tighter">System ID</span>
                        <span className="font-mono text-[10px] text-slate-400">#{incident._id.slice(-6).toUpperCase()}</span>
                      </div>
                    </div>

                    <button className="w-full mt-6 py-4 bg-white border-2 border-slate-100 hover:border-blue-600 hover:text-blue-600 rounded-[1.5rem] text-slate-400 font-black text-[10px] uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 active:scale-95 group/btn">
                      Review Full Capture <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>
    </div>
  );
};

export default IncidentHistory;