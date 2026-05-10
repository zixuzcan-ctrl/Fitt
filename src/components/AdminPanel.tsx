import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Save, LogOut, Plus, Trash2, Globe, DollarSign, Palette, Image as ImageIcon, Database, Lock } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { signInWithGoogle } from '../lib/firebase';

export default function AdminPanel() {
  const { settings, updateSettings, isAdmin, user, logout } = useSettings();
  const [activeTab, setActiveTab] = useState<'branding' | 'appearance' | 'prices' | 'services' | 'socials' | 'gallery'>('branding');
  const [newImageUrl, setNewImageUrl] = useState('');

  if (!isAdmin) return null;

  const isDatabaseLinked = user && user.email === 'proplayerf717@gmail.com';

  return (
    <div className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-2xl overflow-y-auto pt-24 pb-12">
      {!isDatabaseLinked && (
        <div className="max-w-4xl mx-auto px-6 mb-8">
          <div className="bg-amber-500/10 border border-amber-500/30 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-amber-500">
              <Database size={24} />
              <div>
                <h3 className="font-black uppercase tracking-widest text-sm">Action Required: Database Uplink Missing</h3>
                <p className="text-[10px] uppercase font-bold opacity-70">Changes will not save to the live server until you link your Google Admin Account.</p>
              </div>
            </div>
            <button 
              onClick={() => signInWithGoogle()}
              className="px-8 py-3 bg-amber-500 text-black font-black text-xs uppercase tracking-widest rounded-lg hover:bg-amber-400 transition-all flex items-center gap-2"
            >
              <Lock size={14} />
              Authenticate with Google
            </button>
          </div>
        </div>
      )}

      <div className="max-w-4xl mx-auto px-6">
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-accent flex items-center justify-center rounded-xl shadow-[0_0_20px_rgba(250,204,21,0.5)]">
              <span className="text-black font-black text-2xl">A</span>
            </div>
            <div>
              <h1 className="text-3xl font-display font-black tracking-tight uppercase">Control Center</h1>
              <p className="text-neutral-500 text-xs font-black uppercase tracking-widest">Core Command Interface</p>
            </div>
          </div>
          <button 
            onClick={logout}
            className="flex items-center gap-2 px-6 py-3 bg-red-500/10 border border-red-500/30 text-red-500 font-black text-xs uppercase tracking-widest rounded-lg hover:bg-red-500 hover:text-white transition-all"
          >
            <LogOut size={16} />
            Detach Session
          </button>
        </div>

        <div className="grid lg:grid-cols-[200px_1fr] gap-12">
          {/* Sidebar */}
          <div className="space-y-4">
            {[
              { id: 'branding', label: 'Branding', icon: Palette },
              { id: 'appearance', label: 'Appearance', icon: Globe },
              { id: 'prices', label: 'Pricing', icon: DollarSign },
              { id: 'services', label: 'Services', icon: Plus },
              { id: 'socials', label: 'Socials', icon: Globe },
              { id: 'gallery', label: 'Gallery', icon: ImageIcon },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center gap-3 px-6 py-4 rounded-xl text-sm font-black uppercase tracking-widest transition-all ${
                  activeTab === tab.id 
                    ? 'bg-brand text-white shadow-[0_0_20px_rgba(168,85,247,0.4)]' 
                    : 'bg-white/5 text-neutral-500 hover:bg-white/10'
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Content */}
          <div className="glass-card p-10 border-brand/20 bg-brand/[0.02]">
            <AnimatePresence mode="wait">
              {activeTab === 'branding' && (
                <motion.div
                  key="branding"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-8"
                >
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase text-neutral-500 tracking-widest">Logo Identity</label>
                    <input 
                      type="text" 
                      value={settings.branding.logoText}
                      onChange={(e) => updateSettings({ branding: { ...settings.branding, logoText: e.target.value } })}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 focus:outline-none focus:border-brand transition-colors text-sm font-medium"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase text-neutral-500 tracking-widest">Primary Accent Color</label>
                    <input 
                      type="color" 
                      value={settings.branding.accentColor}
                      onChange={(e) => updateSettings({ branding: { ...settings.branding, accentColor: e.target.value } })}
                      className="w-full h-12 bg-white/5 border border-white/10 rounded-lg px-2 py-2 focus:outline-none focus:border-brand transition-colors cursor-pointer"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase text-brand tracking-widest bg-brand/10 px-2 py-1 rounded">MAIN LOGO / PROFILE PIC (DP)</label>
                    <div className="flex gap-4">
                      <input 
                        type="text" 
                        value={settings.branding.dpUrl}
                        onChange={(e) => updateSettings({ branding: { ...settings.branding, dpUrl: e.target.value } })}
                        placeholder="https://example.com/logo.png"
                        className="flex-grow bg-white/5 border border-white/10 rounded-lg px-6 py-4 focus:outline-none focus:border-brand transition-colors text-sm font-medium"
                      />
                      <label className="px-6 bg-white/10 text-white rounded-lg flex items-center justify-center hover:bg-white/20 transition-all cursor-pointer text-xs font-black uppercase tracking-widest">
                        Upload
                        <input 
                          type="file" 
                          accept="image/*" 
                          className="hidden" 
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onloadend = () => {
                                updateSettings({ branding: { ...settings.branding, dpUrl: reader.result as string } });
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                        />
                      </label>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'appearance' && (
                <motion.div
                  key="appearance"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-8"
                >
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase text-neutral-500 tracking-widest">Visual Image Filter</label>
                    <div className="grid grid-cols-2 gap-4">
                      <button 
                        onClick={() => updateSettings({ appearance: { ...settings.appearance, imageFilter: 'none' } })}
                        className={`p-6 rounded-xl border transition-all ${settings.appearance.imageFilter === 'none' ? 'border-brand bg-brand/10 text-brand' : 'border-white/10 bg-white/5 text-neutral-500 hover:bg-white/10'}`}
                      >
                        <div className="font-black uppercase tracking-widest text-xs mb-2">Color Mode</div>
                        <div className="text-[10px] opacity-60">Full saturation for impact</div>
                      </button>
                      <button 
                        onClick={() => updateSettings({ appearance: { ...settings.appearance, imageFilter: 'grayscale' } })}
                        className={`p-6 rounded-xl border transition-all ${settings.appearance.imageFilter === 'grayscale' ? 'border-brand bg-brand/10 text-brand' : 'border-white/10 bg-white/5 text-neutral-500 hover:bg-white/10'}`}
                      >
                        <div className="font-black uppercase tracking-widest text-xs mb-2">B&W Mode</div>
                        <div className="text-[10px] opacity-60">Classic tactical aesthetic</div>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {activeTab === 'services' && (
                <motion.div
                  key="services"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="grid grid-cols-2 gap-4">
                    {settings.services.map((service, index) => (
                      <div key={index} className="flex gap-2">
                        <input 
                          type="text" 
                          value={service}
                          onChange={(e) => {
                            const newServices = [...settings.services];
                            newServices[index] = e.target.value;
                            updateSettings({ services: newServices });
                          }}
                          className="flex-grow bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-brand transition-colors text-[10px] font-black uppercase tracking-widest"
                        />
                        <button 
                          onClick={() => {
                            const newServices = settings.services.filter((_, i) => i !== index);
                            updateSettings({ services: newServices });
                          }}
                          className="px-3 bg-red-500/20 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => updateSettings({ services: [...settings.services, 'NEW SERVICE'] })}
                    className="w-full py-4 border-2 border-dashed border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-neutral-500 hover:border-brand hover:text-brand transition-all flex items-center justify-center gap-2"
                  >
                    <Plus size={16} /> Add New Service
                  </button>
                </motion.div>
              )}

              {activeTab === 'prices' && (
                <motion.div
                  key="prices"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-8"
                >
                  {Object.entries(settings.prices).map(([key, value]) => (
                    <div key={key} className="space-y-3">
                      <label className="text-[10px] font-black uppercase text-neutral-500 tracking-widest">{key} Plan Price</label>
                      <input 
                        type="text" 
                        value={value}
                        onChange={(e) => updateSettings({ prices: { ...settings.prices, [key]: e.target.value } })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 focus:outline-none focus:border-brand transition-colors text-sm font-medium"
                      />
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'socials' && (
                <motion.div
                  key="socials"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-8"
                >
                  {Object.entries(settings.socialLinks).map(([key, value]) => (
                    <div key={key} className="space-y-3">
                      <label className="text-[10px] font-black uppercase text-neutral-500 tracking-widest">{key} Protocol Link</label>
                      <input 
                        type="text" 
                        value={value}
                        onChange={(e) => updateSettings({ socialLinks: { ...settings.socialLinks, [key]: e.target.value } })}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-6 py-4 focus:outline-none focus:border-brand transition-colors text-sm font-medium"
                      />
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'gallery' && (
                <motion.div
                  key="gallery"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex gap-4">
                      <input 
                        type="text" 
                        placeholder="Inject Image URL..."
                        value={newImageUrl}
                        onChange={(e) => setNewImageUrl(e.target.value)}
                        className="flex-grow bg-white/5 border border-white/10 rounded-lg px-6 py-4 focus:outline-none focus:border-brand transition-colors text-sm"
                      />
                      <button 
                        onClick={() => {
                          if (newImageUrl) {
                            updateSettings({ gallery: [newImageUrl, ...settings.gallery] });
                            setNewImageUrl('');
                          }
                        }}
                        className="px-6 bg-brand text-white rounded-lg flex items-center justify-center hover:bg-brand-deep transition-all"
                      >
                        <Plus size={20} />
                      </button>
                    </div>
                    
                    <label className="w-full h-14 bg-accent/20 border border-accent/50 text-accent rounded-lg flex items-center justify-center hover:bg-accent hover:text-black transition-all cursor-pointer text-xs font-black uppercase tracking-widest gap-2">
                       <Plus size={18} />
                       Upload from Device
                       <input 
                        type="file" 
                        accept="image/*" 
                        className="hidden" 
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              updateSettings({ gallery: [reader.result as string, ...settings.gallery] });
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    {settings.gallery.map((img, i) => (
                      <div key={i} className="relative group aspect-square rounded-lg overflow-hidden border border-white/10">
                        <img src={img} className="w-full h-full object-cover group-hover:scale-105 transition-all" referrerPolicy="no-referrer" />
                        <button 
                          onClick={() => {
                            const newGallery = settings.gallery.filter((_, idx) => idx !== i);
                            updateSettings({ gallery: newGallery });
                          }}
                          className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="mt-12 pt-8 border-t border-white/10 flex justify-between items-center">
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-neutral-500">
                {isDatabaseLinked ? (
                  <span className="flex items-center gap-2 text-green-500">
                    <Database size={14} /> Live Sync Active: {user?.email}
                  </span>
                ) : (
                  <span className="flex items-center gap-2 text-amber-500">
                    <Lock size={14} /> Read-Only Preview Mode
                  </span>
                )}
              </div>
              <button 
                onClick={() => isDatabaseLinked ? window.location.reload() : signInWithGoogle()}
                className={`${isDatabaseLinked ? 'btn-accent' : 'bg-white/10 border border-white/20 text-white'} flex items-center gap-2 px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all`}
              >
                {isDatabaseLinked ? (
                  <>
                    <Save size={18} />
                    Commit All Changes
                  </>
                ) : (
                  <>
                    <Lock size={18} />
                    Unlock Database to Save
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
