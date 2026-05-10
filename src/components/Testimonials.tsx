import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

const testimonials = [
  {
    name: 'Rahul Sharma',
    text: 'The gym itself has a great vibe and motivating environment. The equipment is top-notch and the hospitality is even better.',
    role: 'Member since 2023',
    image: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=100',
  },
  {
    name: 'Priya Singh',
    text: 'Modern equipment and supportive trainers. The hygiene level is excellent, which was my biggest priority. Highly recommended!',
    role: 'Member since 2024',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100',
  },
  {
    name: 'Vikas Gupta',
    text: 'Beautiful ambience and friendly atmosphere. I love the CrossFit sessions here, they really push you to your limits.',
    role: 'Member since 2022',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100',
  },
];

export default function Testimonials() {
  const { settings } = useSettings();
  const filterClass = settings.appearance.imageFilter === 'grayscale' ? 'grayscale opacity-60 hover:grayscale-0 hover:opacity-100' : '';

  return (
    <section className="section-padding bg-neutral-950 overflow-hidden" id="testimonials">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-20">
          <div className="space-y-4">
            <span className="text-brand font-bold uppercase tracking-[0.5em] text-xs">Community</span>
            <h2 className="text-5xl font-display font-black tracking-tighter uppercase leading-tight">REAL VOICES, <br />REAL <span className="text-brand">RESULTS</span>.</h2>
          </div>
          <div className="flex gap-1 mt-8 md:mt-0">
            {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={24} fill="#a855f7" stroke="#a855f7" className="shadow-[0_0_10px_rgba(168,85,247,0.5)]" />)}
            <span className="ml-4 font-black text-xl tracking-tighter uppercase">4.9/5 RATING</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="glass-card p-12 relative flex flex-col justify-between border-brand/5 hover:border-brand/20 transition-all duration-500"
            >
              <Quote className="absolute top-10 right-10 text-brand opacity-10" size={50} />
              
              <div className="relative mb-12">
                <p className="text-xl text-neutral-400 italic font-medium leading-relaxed">"{t.text}"</p>
              </div>

              <div className="flex items-center gap-5">
                <div className="relative">
                  <img 
                    src={t.image} 
                    alt={t.name} 
                    className={`w-16 h-16 rounded-lg transition-all duration-500 object-cover border border-white/10 ${filterClass}`} 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-brand rounded-full border-4 border-bg-dark" />
                </div>
                <div>
                  <h4 className="font-display font-black text-lg leading-tight uppercase tracking-tight">{t.name}</h4>
                  <p className="text-brand text-[10px] font-black uppercase tracking-widest mt-1">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
