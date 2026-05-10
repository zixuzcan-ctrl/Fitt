import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Instagram, Facebook, Twitter, Phone, Settings, UserCheck } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

const navItems = [
  { label: 'Home', href: '#' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const { settings, isAdmin } = useSettings();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'bg-black/80 backdrop-blur-lg py-4' : 'bg-transparent py-6'
      }`}
      id="main-nav"
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 group cursor-pointer"
        >
          {settings.branding.dpUrl ? (
            <img src={settings.branding.dpUrl} alt="Logo" className="w-10 h-10 object-contain rounded-lg" />
          ) : (
            <div className="w-10 h-10 bg-brand flex items-center justify-center rounded-lg relative overflow-hidden group-hover:shadow-[0_0_20px_rgba(168,85,247,0.8)] transition-all duration-500">
              <span className="text-white font-black text-2xl relative z-10">{settings.branding.logoText.charAt(0)}</span>
              <div className="absolute inset-x-0 bottom-0 h-1 bg-accent shadow-[0_0_10px_rgba(250,204,21,1)]" />
            </div>
          )}
          <span className="text-2xl font-display font-black tracking-tighter uppercase">
            {settings.branding.logoText.split(' ').map((word, i) => (
              <span key={i} className={i === 1 ? 'text-brand neon-text-purple' : ''}>
                {word}{' '}
              </span>
            ))}
          </span>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-10">
          {navItems.map((item, i) => (
            <motion.a
              key={item.label}
              href={item.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="text-xs uppercase font-black tracking-[0.2em] text-neutral-400 hover:text-accent transition-colors relative group"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand shadow-[0_0_10px_rgba(168,85,247,1)] transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="btn-primary py-2.5 px-8 text-xs tracking-widest border-none"
          >
            ENTER THE VERSE
          </motion.button>
          
          {isAdmin && (
            <div className="flex items-center gap-2 text-accent font-black text-[10px] uppercase tracking-widest border border-accent/30 px-3 py-1.5 rounded-md bg-accent/5">
              <UserCheck size={14} />
              ADMIN
            </div>
          )}
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 lg:hidden">
          {isAdmin && (
            <div className="flex items-center gap-2 text-accent font-black text-[8px] uppercase tracking-widest border border-accent/20 px-2 py-1 rounded bg-accent/5">
              <UserCheck size={12} />
              ADMIN
            </div>
          )}
          <button 
            className="text-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-neutral-900 border-t border-white/10 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-display font-medium hover:text-brand transition-colors"
                >
                  {item.label}
                </a>
              ))}
              
              <button className="btn-primary w-full py-4 mt-4">JOIN NOW</button>
              
              <div className="pt-6 border-t border-white/5 flex flex-col gap-6">
                <div className="flex items-center justify-between text-neutral-500">
                  <div className="flex gap-4">
                    <Instagram className="hover:text-brand transition-colors cursor-pointer" />
                    <Facebook className="hover:text-brand transition-colors cursor-pointer" />
                    <Twitter className="hover:text-brand transition-colors cursor-pointer" />
                    <Phone className="hover:text-brand transition-colors cursor-pointer" />
                  </div>
                  
                  {/* Internal Setting Link */}
                  <div 
                    onClick={() => {
                      // We'll let App.tsx handle the actual logic but we can trigger it or just use the button already there
                      // Since I already have the floating button, I might just add an Admin Login link here
                      setIsOpen(false);
                      // Custom event to trigger login
                      window.dispatchEvent(new CustomEvent('open-admin-login'));
                    }}
                    className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest cursor-pointer hover:text-brand transition-all"
                  >
                    <Settings size={14} />
                    ADMIN LOG
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
