import { motion } from 'motion/react';
import { Instagram, Twitter, Linkedin } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

const trainers = [
  {
    name: 'Alex Rivera',
    role: 'Strength & Conditioning',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fe?auto=format&fit=crop&q=80&w=600',
    exp: '8+ Years',
  },
  {
    name: 'Sarah Chen',
    role: 'HIIT & Mobility',
    image: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&q=80&w=600',
    exp: '6+ Years',
  },
  {
    name: 'Marcus Thorne',
    role: 'Bodybuilding Specialist',
    image: 'https://images.unsplash.com/photo-1541534741688-6078c64b52d2?auto=format&fit=crop&q=80&w=600',
    exp: '10+ Years',
  },
  {
    name: 'Elena Vance',
    role: 'Yoga & Nutrition',
    image: 'https://images.unsplash.com/photo-1518611012118-2969c63d002e?auto=format&fit=crop&q=80&w=600',
    exp: '5+ Years',
  },
];

export default function Trainers() {
  const { settings } = useSettings();
  const filterClass = settings.appearance.imageFilter === 'grayscale' ? 'grayscale opacity-60 hover:grayscale-0 hover:opacity-100' : '';

  return (
    <section className="section-padding bg-neutral-950" id="trainers">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="space-y-4">
            <span className="text-brand font-bold uppercase tracking-[0.5em] text-xs">Expert Team</span>
            <h2 className="text-5xl font-display font-black tracking-tighter">MEET THE <span className="text-brand italic">MASTERS</span>.</h2>
          </div>
          <p className="max-w-md text-neutral-400 font-medium leading-relaxed">
            Our elite squad of trainers are world-class athletes dedicated to pushing your limits and unlocking your potential.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, i) => (
            <motion.div
              key={trainer.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-white/10 group-hover:border-brand/50 transition-colors duration-500">
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className={`w-full h-full object-cover group-hover:scale-110 transition-all duration-700 ${filterClass}`}
                  referrerPolicy="no-referrer"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/10 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
                
                {/* Experience Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-accent text-black text-[10px] font-black uppercase rounded shadow-[0_0_10px_rgba(250,204,21,0.5)]">
                    {trainer.exp} XP
                  </span>
                </div>

                {/* Info Container */}
                <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-2xl font-display font-black mb-1 group-hover:text-accent transition-colors">{trainer.name}</h3>
                  <p className="text-brand text-xs font-black uppercase mb-4 tracking-widest">{trainer.role}</p>
                  
                  <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-300">
                    <button className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand hover:border-transparent transition-all">
                      <Instagram size={16} />
                    </button>
                    <button className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand hover:border-transparent transition-all">
                      <Twitter size={16} />
                    </button>
                    <button className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center hover:bg-brand hover:border-transparent transition-all">
                      <Linkedin size={16} />
                    </button>
                  </div>
                </div>
              </div>
              {/* Corner accent */}
              <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-2 border-r-2 border-brand opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
