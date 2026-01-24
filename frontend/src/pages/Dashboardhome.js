import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Bell, Settings, ShieldAlert } from 'lucide-react';

export default function Dashboardhome() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [incidents, setIncidents] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    // Fetch user
    fetch('http://localhost:5000/api/dashboard', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => setUser(data.user))
      .catch(() => navigate('/login'));

    // Fetch incidents
    fetch('http://localhost:5000/api/incidents')
      .then(res => res.json())
      .then(data => setIncidents(data))
      .catch(err => console.error('Incident fetch error', err));
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const latest = incidents[0];

  return (
    <div className="min-h-screen bg-white text-gray-900">
      
      {/* Top Bar */}
      <header className="flex items-center justify-between px-6 py-4 border-b">
        <div className="flex items-center gap-3">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold flex items-center gap-2">
            <ShieldAlert className="text-blue-600" />
            Video Incident Dashboard
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <Bell className="w-5 h-5" />
          <Settings className="w-5 h-5" />
          <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center">
            {user?.name?.[0] || 'U'}
          </div>
        </div>
      </header>

      {/* Side Menu */}
      {menuOpen && (
        <aside className="absolute top-16 left-0 w-60 bg-white shadow-lg border h-full z-50">
          <nav className="flex flex-col p-4 gap-4">
            <button onClick={() => navigate('/dashboard')} className="text-left">Dashboard</button>
            <button onClick={() => navigate('/incidents')} className="text-left">Incidents History</button>
            <button onClick={logout} className="text-left text-red-600">Logout</button>
          </nav>
        </aside>
      )}

      {/* Main Content */}
      <main className="p-6 grid grid-cols-3 gap-6">

        
            {/* Video Feed */}
    <div className="col-span-6 bg-black rounded-xl overflow-hidden shadow">
      <div className="text-white px-4 py-2 text-sm">
        INCIDENT VIDEO • {latest?.cameraId || 'CAM-01'}
      </div>

      {latest?.videoPath ? (
        <video
          controls
          className="w-full max-h-[400px] bg-black"
          src={`http://localhost:5000${latest.videoPath}`}
        />
      ) : (
        <div className="text-white text-center py-20">
          No video available
        </div>
      )}
    </div>
            {/* Incident Details */}
    <div className="col-span-6 border rounded-xl p-8 shadow bg-gray-50">
      <h2 className="font-semibold mb-3">Incident Details</h2>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <span className="font-medium">Camera ID:</span> {latest?.cameraId}
        </div>

        <div>
          <span className="font-medium">Status:</span>
          <span className="ml-2 px-2 py-1 bg-green-100 text-green-700 rounded text-xs">
            {latest?.status}
          </span>
        </div>

        <div>
          <span className="font-medium">Confidence: </span>
          {latest ? Math.round(latest.confidence * 100) : '—'}%
        </div>

        <div>
          <span className="font-medium">Detected At: </span>
          {latest ? new Date(latest.timestamp).toLocaleString() : '—'}
        </div>
      </div>
    </div>





      </main>
    </div>
  );
}
