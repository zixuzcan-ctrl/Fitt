import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

export default function Hero() {
  const { settings } = useSettings();
  const filterClass = settings.appearance.imageFilter === 'grayscale' ? 'grayscale opacity-20' : 'opacity-30';

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden" id="home">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black z-0" />
      
      {/* Background Video Placeholder / Animated Visual */}
      <div className={`absolute inset-0 -z-10 bg-[url('https://lh3.googleusercontent.com/p/AF1QipNUJHQEg4Np1vMDsy7hsGEnCV_UsYlbYM9rOyST=w2000')] bg-cover bg-center transition-all duration-1000 scale-105 ${filterClass}`} />
      <div className="absolute inset-0 -z-10 cyber-grid opacity-20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="mb-8 inline-block"
        >
          <span className="px-5 py-2 rounded-lg border border-brand/50 bg-brand/10 text-brand text-xs font-bold tracking-[0.3em] uppercase backdrop-blur-md shadow-[0_0_15px_rgba(168,85,247,0.3)]">
            Futuristic Fitness Studio
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl lg:text-9xl font-display font-black leading-[0.85] tracking-tighter uppercase mb-6"
        >
          TRANSFORM <br /> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand via-brand-light to-accent neon-text-purple">{settings.branding.logoText}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-neutral-400 max-w-2xl mx-auto mb-10 font-medium tracking-wide"
        >
          Step into the future of fitness. 24/7 premium training environment with neon aesthetics, elite human performance tech, and high-energy vibes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button className="btn-primary group flex items-center gap-3 px-12 py-5 text-lg uppercase tracking-widest font-black">
            JOIN THE VERSE
            <motion.span
              animate={{ x: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="text-accent"
            >
              ▶
            </motion.span>
          </button>
          
          <button className="flex items-center gap-3 text-white font-bold group px-8 py-5 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-300 uppercase tracking-widest font-black">
            <span className="w-10 h-10 rounded-full border border-brand/50 flex items-center justify-center group-hover:bg-brand group-hover:text-white transition-all duration-300 shadow-[0_0_10px_rgba(168,85,247,0.5)]">
              <Play size={16} fill="currentColor" />
            </span>
            GET FREE ACCESS
          </button>
        </motion.div>
      </div>

      {/* Futuristic Accents */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-brand/10 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-accent/5 blur-[120px] rounded-full animate-pulse" />

      {/* Floating Elements */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold opacity-50">Scroll to Explore</span>
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-0.5 h-12 bg-gradient-to-b from-brand to-transparent"
        />
      </div>
    </section>
  );
}
