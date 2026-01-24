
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
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
    } else {
      fetch('http://localhost:5000/api/dashboard', {
        headers: { Authorization: `Bearer ${token}` }
      })
        .then(res => res.json())
        .then(data => setUser(data.user))
        .catch(() => {
          localStorage.removeItem('token');
          navigate('/login');
        });
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">

      {/* 🔹 Top Navbar */}
      <div className="w-full bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl font-bold"
        >
          ☰
        </button>

        <h1 className="text-xl font-semibold">Home</h1>

        <div className="text-sm text-gray-600">
          {user?.name || user?.email}
        </div>
      </div>

      {/* 🔹 Hamburger Menu */}
      {menuOpen && (
        <div className="absolute top-16 left-4 bg-white shadow-lg rounded-lg w-56 border border-gray-200 z-50">
          <button
            onClick={() => navigate('/dashboard')}
            className="block w-full text-left px-4 py-3 hover:bg-gray-100"
          >
            Dashboard
          </button>

          <button
            onClick={() => navigate('/incidents')}
            className="block w-full text-left px-4 py-3 hover:bg-gray-100"
          >
            Incidents History
          </button>

          <button
            onClick={handleLogout}
            className="block w-full text-left px-4 py-3 text-red-600 hover:bg-gray-100"
          >
            Logout
          </button>
        </div>
      )}

      {/* 🔹 Page Content */}
      <div className="flex flex-col items-center justify-center mt-24">
        <h2 className="text-3xl font-bold mb-3">
          Welcome to the Home Dashboard
        </h2>

        {user ? (
          <p className="text-gray-600">
            Logged in as <strong>{user.name || user.email}</strong>
          </p>
        ) : (
          <p className="text-gray-400">Loading user info...</p>
        )}
      </div>
    </div>
  );
}



