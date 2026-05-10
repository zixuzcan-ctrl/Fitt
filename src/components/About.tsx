import { motion } from 'motion/react';
import { useSettings } from '../context/SettingsContext';

const stats = [
  { label: '5-Star Reviews', value: '127+' },
  { label: 'Open', value: '24/7' },
  { label: 'Programs', value: '10+' },
  { label: 'Experience', value: 'Elite' },
];

export default function About() {
  const { settings } = useSettings();
  return (
    <section className="section-padding bg-bg-dark relative overflow-hidden" id="about">
      <div className="absolute inset-0 cyber-grid opacity-5" />
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border border-brand/20 group backdrop-blur-sm bg-brand/5">
            <img 
              src="https://lh3.googleusercontent.com/p/AF1QipNYtsOT8NJ8nPDCcOyDK5vp-EainuA5BIDnRiD=w1000" 
              alt="Fittverse Gym Interior" 
              className={`w-full aspect-[4/5] object-cover group-hover:scale-110 transition-transform duration-700 ${settings.appearance.imageFilter === 'grayscale' ? 'grayscale opacity-60 hover:grayscale-0 hover:opacity-100' : ''}`}
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-brand/10 opacity-60" />
            {/* LED Glow Strip */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-brand shadow-[0_0_15px_rgba(168,85,247,1)]" />
          </div>
          {/* Decorative element */}
          <div className="absolute -top-10 -left-10 w-60 h-60 bg-brand rounded-full blur-[120px] opacity-20 -z-10" />
          <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-accent rounded-full blur-[120px] opacity-10 -z-10" />
        </motion.div>

        <div>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="h-0.5 w-12 bg-brand shadow-[0_0_10px_rgba(168,85,247,1)]" />
            <span className="text-brand font-bold uppercase tracking-[0.5em] text-xs block">Cybernetic Fitness</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-display font-black leading-tight mb-8"
          >
            NOT JUST A GYM. <br />
            <span className="text-brand italic neon-text-purple">A PERFORMANCE LAB.</span>
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="space-y-6 text-neutral-400 leading-relaxed text-lg font-medium"
          >
            <p>
              Fittverse Gym is Indirapuram's premium cyberpunk fitness hub. We integrate high-intensity training with a luxury neon aesthetic, creating an atmosphere that rewards every drop of sweat with pure energy.
            </p>
            <p className="text-white/80 border-l-2 border-accent pl-6 bg-accent/5 py-4 rounded-r-lg">
              Our 24/7 facility features elite metabolic conditioning zones, tactical strength gear, and a community of high-performers ready to redefine modern fitness.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 bg-white/5 p-8 rounded-2xl border border-white/10 backdrop-blur-md">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl font-display font-black text-white mb-1 tracking-tighter">
                  {stat.label === 'Open' ? <span className="text-accent">{stat.value}</span> : stat.value}
                </div>
                <div className="text-[10px] uppercase font-black tracking-widest text-brand">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-accent mt-12 px-12"
          >
            INITIATE TRAINING
          </motion.button>
        </div>
      </div>
    </section>
  );
}
