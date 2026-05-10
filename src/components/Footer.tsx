import { Instagram, Facebook, Twitter, Youtube } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

export default function Footer() {
  const { settings } = useSettings();

  return (
    <footer className="bg-black pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-20 mb-24">
          <div className="col-span-1 lg:col-span-1">
            <div className="flex items-center gap-3 mb-10">
              {settings.branding.dpUrl ? (
                <img src={settings.branding.dpUrl} alt="Logo" className="w-9 h-9 object-contain rounded-lg" />
              ) : (
                <div className="w-9 h-9 bg-brand flex items-center justify-center rounded-lg relative overflow-hidden">
                  <span className="text-white font-black text-2xl relative z-10">{settings.branding.logoText.charAt(0)}</span>
                  <div className="absolute inset-x-0 bottom-0 h-1.5 bg-accent" />
                </div>
              )}
              <span className="text-2xl font-display font-black tracking-tighter uppercase tracking-[-0.05em]">
                {settings.branding.logoText.split(' ').map((word, i) => (
                  <span key={i} className={i === 1 ? 'text-brand' : ''}>
                    {word}{' '}
                  </span>
                ))}
              </span>
            </div>
            <p className="text-neutral-500 mb-10 leading-relaxed font-medium">
              Revolutionizing the human performance interface in Indirapuram. 24/7 tactical fitness experience for elites.
            </p>
            <div className="flex gap-4">
              <a href={settings.socialLinks.instagram} className="w-11 h-11 rounded-lg border border-white/10 flex items-center justify-center hover:bg-brand hover:border-transparent transition-all shadow-[0_0_15px_rgba(0,0,0,0.3)] group transition-all">
                <Instagram size={20} className="text-neutral-400 group-hover:text-white" />
              </a>
              <a href={settings.socialLinks.facebook} className="w-11 h-11 rounded-lg border border-white/10 flex items-center justify-center hover:bg-brand hover:border-transparent transition-all shadow-[0_0_15px_rgba(0,0,0,0.3)] group transition-all">
                <Facebook size={20} className="text-neutral-400 group-hover:text-white" />
              </a>
              <a href={settings.socialLinks.twitter} className="w-11 h-11 rounded-lg border border-white/10 flex items-center justify-center hover:bg-brand hover:border-transparent transition-all shadow-[0_0_15px_rgba(0,0,0,0.3)] group transition-all">
                <Twitter size={20} className="text-neutral-400 group-hover:text-white" />
              </a>
              <a href={settings.socialLinks.youtube} className="w-11 h-11 rounded-lg border border-white/10 flex items-center justify-center hover:bg-brand hover:border-transparent transition-all shadow-[0_0_15px_rgba(0,0,0,0.3)] group transition-all">
                <Youtube size={20} className="text-neutral-400 group-hover:text-white" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-black mb-10 uppercase tracking-[0.3em] text-[10px]">Navigation</h4>
            <ul className="space-y-4">
              {['Home', 'Tactical Intel', 'Masters', 'Access Plans', 'Visual Feed', 'Uplink'].map((item, i) => (
                <li key={item}>
                  <a href={`#${['home', 'about', 'trainers', 'pricing', 'gallery', 'contact'][i]}`} className="text-neutral-500 hover:text-brand transition-colors text-sm font-bold uppercase tracking-widest">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black mb-10 uppercase tracking-[0.3em] text-[10px]">Protocols</h4>
            <ul className="space-y-4">
              {['CrossFit', 'Personal Training', 'Yoga', 'HIIT', 'Zumba', 'Kickboxing'].map((item) => (
                <li key={item}>
                  <a href="#services" className="text-neutral-500 hover:text-brand transition-colors text-sm font-bold uppercase tracking-widest">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black mb-10 uppercase tracking-[0.3em] text-[10px]">Transmission</h4>
            <p className="text-neutral-500 text-sm mb-8 font-medium">Join our encrypted network for tactical fitness updates.</p>
            <div className="relative group">
              <input 
                type="email" 
                placeholder="Secure Email" 
                className="w-full bg-white/5 border border-white/10 rounded-lg px-5 py-5 focus:outline-none focus:border-brand transition-colors text-xs font-black uppercase tracking-widest"
              />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-3 bg-brand text-white font-black text-[10px] uppercase rounded-md shadow-[0_0_15px_rgba(168,85,247,0.4)]">JOIN</button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/5 gap-8">
          <p className="text-neutral-700 text-[10px] font-black uppercase tracking-[0.4em]">
            © 2026 FITTVERSE GYM. CORE OPS VERIFIED.
          </p>
          <div className="flex gap-12">
            <a href="#" className="text-neutral-700 hover:text-brand transition-colors text-[10px] font-black uppercase tracking-[0.3em]">Privacy Protocol</a>
            <a href="#" className="text-neutral-700 hover:text-brand transition-colors text-[10px] font-black uppercase tracking-[0.3em]">Terms of Engagement</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
