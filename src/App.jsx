import React, { useState } from 'react';
import Dashboard from './pages/Dashboard';
import { Menu, X, LogOut } from 'lucide-react';
import './index.css';

function App() {
  const [user, setUser] = useState({ name: 'Patient', email: 'patient@strivo.com' });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');

  const handleLogout = () => {
    // Logout functionality
  };

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed md:relative w-64 h-full bg-gradient-to-b from-blue-600 to-emerald-600 text-white shadow-2xl transition-transform z-40`}>
        <div className="p-6 border-b border-white/20">
          <h1 className="text-2xl font-bold">STRIVO</h1>
          <p className="text-blue-100 text-sm mt-1">Stroke Recovery Platform</p>
        </div>

        <nav className="p-4 space-y-2">
          <NavButton active={activeSection === 'dashboard'} onClick={() => { setActiveSection('dashboard'); setSidebarOpen(false); }}>📊 Dashboard</NavButton>
          <NavButton active={activeSection === 'emg'} onClick={() => { setActiveSection('emg'); setSidebarOpen(false); }}>📈 EMG Data</NavButton>
          <NavButton active={activeSection === 'therapy'} onClick={() => { setActiveSection('therapy'); setSidebarOpen(false); }}>🏋️ Therapy</NavButton>
          <NavButton active={activeSection === 'progress'} onClick={() => { setActiveSection('progress'); setSidebarOpen(false); }}>📅 Progress</NavButton>
        </nav>

        <div className="absolute bottom-6 left-4 right-4">
          <button onClick={() => handleLogout()} className="w-full bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg font-semibold flex items-center justify-center gap-2">
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b shadow-sm px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden p-2 hover:bg-gray-100 rounded">
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <h2 className="text-2xl font-bold text-gray-800">
              {activeSection === 'dashboard' && 'Dashboard'}
              {activeSection === 'emg' && 'EMG Data'}
              {activeSection === 'therapy' && 'Therapy'}
              {activeSection === 'progress' && 'Progress'}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-gray-600">{user?.name}</span>
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-emerald-400 rounded-full flex items-center justify-center text-white font-bold">
              {user?.name?.[0]?.toUpperCase()}
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-6">
          <Dashboard section={activeSection} />
        </main>
      </div>

      {sidebarOpen && <div className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-30" onClick={() => setSidebarOpen(false)} />}
    </div>
  );
}

function NavButton({ active, onClick, children }) {
  return (
    <button onClick={onClick} className={`w-full text-left px-4 py-3 rounded-lg transition-all ${active ? 'bg-white/20 border-l-4 border-white' : 'hover:bg-white/10'}`}>
      {children}
    </button>
  );
}

export default App;
