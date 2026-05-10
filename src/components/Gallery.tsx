import { motion } from 'motion/react';
import { useSettings } from '../context/SettingsContext';

export default function Gallery() {
  const { settings } = useSettings();

  return (
    <section className="section-padding bg-black" id="gallery">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 px-4">
          <h2 className="text-4xl md:text-6xl font-display font-black tracking-tighter uppercase mb-4">THE <span className="text-brand italic">SCENE</span></h2>
          <div className="w-24 h-1 bg-brand mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {settings.gallery.map((src, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02, zIndex: 10 }}
              className="relative aspect-square overflow-hidden rounded-xl cursor-pointer group border border-white/5 hover:border-brand/40 transition-colors duration-500"
            >
              <img 
                src={src} 
                alt={`Gallery ${i}`} 
                className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${settings.appearance.imageFilter === 'grayscale' ? 'grayscale opacity-60 hover:grayscale-0 hover:opacity-100' : ''}`} 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-transparent to-brand/10 opacity-60 group-hover:opacity-20 transition-opacity" />
              <div className="absolute bottom-4 left-4 right-4 h-0.5 bg-brand scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 shadow-[0_0_10px_rgba(168,85,247,1)]" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
