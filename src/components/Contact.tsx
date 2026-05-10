import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Send, MessageCircle } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

export default function Contact() {
  const { settings } = useSettings();

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${settings.socialLinks.whatsapp}`, '_blank');
  };

  return (
    <section className="section-padding bg-neutral-950 relative" id="contact">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Info Side */}
          <div className="space-y-12">
            <div>
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                className="flex items-center gap-3 mb-6"
              >
                <div className="h-0.5 w-10 bg-accent shadow-[0_0_10px_rgba(250,204,21,1)]" />
                <span className="text-accent font-black uppercase tracking-[0.4em] text-[10px] block">Communication Uplink</span>
              </motion.div>
              <h2 className="text-5xl md:text-7xl font-display font-black tracking-tighter uppercase leading-[0.85]">SYSTEMS <br /><span className="text-brand italic neon-text-purple">READY.</span></h2>
            </div>

            <div className="space-y-8">
              <div className="flex gap-6 items-start group cursor-pointer bg-white/5 p-6 rounded-2xl border border-white/5 hover:border-brand/30 transition-all duration-500">
                <div className="w-14 h-14 rounded-xl bg-bg-card flex items-center justify-center group-hover:bg-brand transition-all shadow-[0_0_20px_rgba(168,85,247,0.2)] shrink-0">
                  <MapPin className="text-brand group-hover:text-white" size={24} />
                </div>
                <div>
                  <h4 className="font-display font-black text-xl mb-1 tracking-tight uppercase">LOCATION</h4>
                  <p className="text-neutral-500 group-hover:text-neutral-300 transition-colors">12, Niti Khand I, Indirapuram, Ghaziabad, UP 201014</p>
                </div>
              </div>

              <div className="flex gap-6 items-start group cursor-pointer bg-white/5 p-6 rounded-2xl border border-white/5 hover:border-brand/30 transition-all duration-500">
                <div className="w-14 h-14 rounded-xl bg-bg-card flex items-center justify-center group-hover:bg-brand transition-all shadow-[0_0_20px_rgba(168,85,247,0.2)] shrink-0">
                  <Phone className="text-brand group-hover:text-white" size={24} />
                </div>
                <div>
                  <h4 className="font-display font-black text-xl mb-1 tracking-tight uppercase">PHONE</h4>
                  <p className="text-neutral-500 group-hover:text-neutral-300 transition-colors">+91 99999 99999</p>
                </div>
              </div>

              <div className="flex gap-6 items-start group cursor-pointer bg-white/5 p-6 rounded-2xl border border-white/5 hover:border-brand/30 transition-all duration-500">
                <div className="w-14 h-14 rounded-xl bg-bg-card flex items-center justify-center group-hover:bg-brand transition-all shadow-[0_0_20px_rgba(168,85,247,0.2)] shrink-0">
                  <Mail className="text-brand group-hover:text-white" size={24} />
                </div>
                <div>
                  <h4 className="font-display font-black text-xl mb-1 tracking-tight uppercase">EMAIL</h4>
                  <p className="text-neutral-500 group-hover:text-neutral-300 transition-colors">ops@fittversegym.com</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <button 
                onClick={handleWhatsApp}
                className="flex items-center gap-3 px-8 py-5 bg-[#25D366]/20 border border-[#25D366]/50 text-[#25D366] font-black rounded-lg hover:bg-[#25D366] hover:text-white active:scale-95 transition-all text-xs tracking-widest shadow-[0_0_15px_rgba(37,211,102,0.2)]"
              >
                <MessageCircle size={18} fill="currentColor" />
                WHATSAPP UPLINK
              </button>
              <button className="flex items-center gap-3 px-8 py-5 bg-accent/20 border border-accent/50 text-accent font-black rounded-lg hover:bg-accent hover:text-black active:scale-95 transition-all text-xs tracking-widest shadow-[0_0_15px_rgba(250,204,21,0.2)]">
                REQUEST CALLBACK
              </button>
            </div>
          </div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 md:p-14 border-brand/20 bg-brand/[0.03]"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand/10 blur-[60px] -z-10" />
            
            <h3 className="text-4xl font-display font-black mb-12 tracking-tight uppercase tracking-tighter">DATA ENTRY</h3>
            
            <form className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase text-neutral-600 tracking-[0.3em] pl-1">Identity</label>
                  <input 
                    type="text" 
                    placeholder="Full Name" 
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 focus:outline-none focus:border-brand transition-colors text-sm font-medium focus:bg-brand/5"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase text-neutral-600 tracking-[0.3em] pl-1">Contact ID</label>
                  <input 
                    type="tel" 
                    placeholder="Phone No." 
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 focus:outline-none focus:border-brand transition-colors text-sm font-medium focus:bg-brand/5"
                  />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase text-neutral-600 tracking-[0.3em] pl-1">Training Protocol</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 focus:outline-none focus:border-brand transition-colors text-sm appearance-none cursor-pointer font-medium focus:bg-brand/5">
                  <option className="bg-bg-dark">Metabolic HIIT</option>
                  <option className="bg-bg-dark">Tactical CrossFit</option>
                  <option className="bg-bg-dark">Elite Strength</option>
                  <option className="bg-bg-dark">Cyber Yoga</option>
                </select>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black uppercase text-neutral-600 tracking-[0.3em] pl-1">Objective</label>
                <textarea 
                  rows={3} 
                  placeholder="Define your fitness goals..." 
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 focus:outline-none focus:border-brand transition-colors text-sm resize-none font-medium focus:bg-brand/5"
                />
              </div>
              
              <button 
                type="button" 
                className="btn-primary w-full py-6 flex items-center justify-center gap-4 text-xs font-black tracking-[0.4em] uppercase"
              >
                TRANSMIT DATA
                <Send size={16} className="text-accent" />
              </button>
            </form>
          </motion.div>
        </div>

        {/* Map Placeholder Embed (Iframe) */}
        <div className="mt-24 h-[500px] w-full rounded-3xl overflow-hidden border border-white/10 grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.1648754160477!2d77.3732454!3d28.6398056!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cf30966a0141f%3A0x6335198031d279d0!2zRklUVFZFUlNFIEdZTSAoMjQgSE9VUlMp!5e0!3m2!1sen!2sin!4v1715356180123!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
