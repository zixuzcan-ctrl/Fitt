import { motion } from 'motion/react';
import { Dumbbell, Zap, Heart, Flame, Timer, Bike, Apple, Music } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

const getIcon = (title: string) => {
  const lower = title.toLowerCase();
  if (lower.includes('hit') || lower.includes('hiit')) return Zap;
  if (lower.includes('cross') || lower.includes('functional')) return Flame;
  if (lower.includes('zumba') || lower.includes('dance')) return Music;
  if (lower.includes('yoga')) return Heart;
  if (lower.includes('strength') || lower.includes('weight')) return Dumbbell;
  if (lower.includes('kick')) return Zap;
  if (lower.includes('cycle') || lower.includes('bike')) return Bike;
  if (lower.includes('nutrition')) return Apple;
  return Timer;
};

export default function Services() {
  const { settings } = useSettings();

  return (
    <section className="section-padding bg-black relative" id="services">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-4">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-brand font-bold uppercase tracking-[0.5em] text-xs"
          >
            Our Programs
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-black tracking-tighter uppercase"
          >
            PRECISION <span className="text-brand">FITNESS</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {settings.services.map((service, i) => {
            const IconComponent = getIcon(service);
            return (
              <motion.div
                key={service}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 4) * 0.1 }}
                whileHover={{ y: -8 }}
                className="glass-card p-8 group relative overflow-hidden flex flex-col justify-between border-brand/10 hover:border-brand/40 transition-colors"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand/5 rounded-full blur-2xl -mr-10 -mt-10 group-hover:bg-brand/20 transition-colors duration-500" />
                <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-brand/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div>
                  <div className="w-16 h-16 rounded-xl bg-bg-card flex items-center justify-center mb-6 group-hover:bg-brand group-hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all duration-300 border border-white/10 group-hover:border-transparent">
                    <IconComponent size={30} className="text-brand group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-brand transition-colors tracking-tight uppercase">{service}</h3>
                  <p className="text-neutral-500 text-sm leading-relaxed group-hover:text-neutral-300 transition-colors">Tactical protocol designed for peak physical output and neural synchronization.</p>
                </div>

                <div className="mt-8 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-neutral-600 group-hover:text-accent transition-colors">
                  Protocol Status <span className="text-brand">/</span> ACTIVE-{(i + 1).toString().padStart(2, '0')}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
