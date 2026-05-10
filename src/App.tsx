/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, Lock, X } from 'lucide-react';

// Context
import { SettingsProvider, useSettings } from './context/SettingsContext';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Trainers from './components/Trainers';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ThreeBackground from './components/ThreeBackground';
import Loader from './components/Loader';
import ScrollProgress from './components/ScrollProgress';
import CursorGlow from './components/CursorGlow';
import AdminPanel from './components/AdminPanel';

// Firebase
import { signInWithGoogle } from './lib/firebase';

function AppContent() {
  const { login, isAdmin, loading } = useSettings();
  const [showLogin, setShowLogin] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: 'ease-out-quad',
    });

    const handleOpenLogin = () => setShowLogin(true);
    window.addEventListener('open-admin-login', handleOpenLogin);
    return () => window.removeEventListener('open-admin-login', handleOpenLogin);
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (login(password)) {
      setShowLogin(false);
      setPassword('');
      setError(false);
    } else {
      setError(true);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await signInWithGoogle();
      // After successful Google login, the user will have Firestore write permissions
      // We don't automatically trigger 'isAdmin' UI state here unless we want to,
      // but the Security Rules will now allow them to save changes.
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <Loader />;

  return (
    <main className="relative min-h-screen">
      <Loader />
      <ScrollProgress />
      <CursorGlow />
      <ThreeBackground />
      <Navbar />
      
      <div className="relative">
        <Hero />
        
        {/* Decorative Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        
        <About />
        <Services />
        <Trainers />
        <Pricing />
        <Testimonials />
        <Gallery />
        <Contact />
        <Footer />
      </div>

      <AdminPanel />

      {/* Subtle Admin Trigger in Footer Area */}
      {!isAdmin && (
        <button 
          onClick={() => setShowLogin(true)}
          className="fixed bottom-6 right-6 w-10 h-10 bg-white/5 backdrop-blur-md rounded-lg flex items-center justify-center text-neutral-600 hover:text-brand transition-all z-40 border border-white/10"
        >
          <Settings size={18} />
        </button>
      )}

      {/* Login Modal */}
      <AnimatePresence>
        {showLogin && (
          <div className="fixed inset-0 z-[80] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLogin(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-md glass-card p-10 border-brand/40"
            >
              <button 
                onClick={() => setShowLogin(false)}
                className="absolute top-6 right-6 text-neutral-500 hover:text-white"
              >
                <X size={20} />
              </button>

              <div className="flex flex-col items-center text-center mb-10">
                <div className="w-16 h-16 bg-brand/20 flex items-center justify-center rounded-2xl mb-6 shadow-[0_0_20px_rgba(168,85,247,0.3)]">
                  <Lock className="text-brand" size={32} />
                </div>
                <h2 className="text-3xl font-display font-black tracking-tight uppercase">Admin Access</h2>
                <p className="text-neutral-500 text-xs font-bold tracking-[0.3em] uppercase mt-2">Core System Protocol</p>
              </div>

              <form onSubmit={handleLogin} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase text-neutral-600 tracking-widest pl-1">Encryption Key</label>
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter Access Code"
                    className={`w-full bg-white/5 border rounded-lg px-6 py-4 focus:outline-none transition-all text-center tracking-[0.5em] font-black ${
                      error ? 'border-red-500 bg-red-500/5' : 'border-white/10 focus:border-brand'
                    }`}
                    autoFocus
                  />
                  {error && <p className="text-red-500 text-[10px] font-black uppercase text-center mt-2 tracking-widest">Invalid Access Code</p>}
                </div>
                <button type="submit" className="btn-primary w-full py-5 text-xs font-black tracking-[0.3em] uppercase">
                  INITIALIZE UPLINK
                </button>
              </form>

              <div className="mt-8 space-y-4">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
                  <div className="relative flex justify-center text-[8px] uppercase font-black tracking-[0.3em]"><span className="bg-[#0a0a0a] px-4 text-neutral-600">Advanced Authentication</span></div>
                </div>

                <button 
                  onClick={handleGoogleLogin}
                  className="w-full py-4 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center gap-3 text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all group"
                >
                  <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/action/google.svg" className="w-4 h-4" alt="Google" />
                  Grant Firestore Permission
                </button>
                <p className="text-[8px] text-neutral-600 text-center uppercase font-black tracking-widest">Signed tokens required for live database sync</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default function App() {
  return (
    <SettingsProvider>
      <AppContent />
    </SettingsProvider>
  );
}

