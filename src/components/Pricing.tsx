import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

export default function Pricing() {
  const { settings } = useSettings();
  
  const plansData = [
    {
      name: 'Basic Plan',
      price: settings.prices.basic,
      period: '/mo',
      features: ['All Gym Facilities', '24/7 Access', 'Standard Lockers', '1 Health Consultation', 'Community Events'],
    },
    {
      name: 'Pro Plan',
      price: settings.prices.pro,
      period: '/mo',
      features: ['Everything in Basic', 'Personal Trainer (2 sessions)', 'Nutrition Guide', 'Private Lockers', 'Access to CrossFit Zone'],
      recommended: true,
    },
    {
      name: 'Elite Plan',
      price: settings.prices.elite,
      period: '/mo',
      features: ['Everything in Pro', 'Unlimited Personal Training', 'Daily Meal Delivery', 'Recovery Spa Access', 'Vittverse Kit Included'],
    },
  ];

  return (
    <section className="section-padding bg-black relative" id="pricing">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-6">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-brand font-bold uppercase tracking-[0.5em] text-xs"
          >
            Membership
          </motion.span>
          <h2 className="text-6xl md:text-8xl font-display font-black tracking-tighter uppercase">
            CHOOSE YOUR <span className="text-brand">POWER</span>.
          </h2>
          <p className="text-neutral-500 font-medium max-w-xl mx-auto">
            Flexible plans designed for your success. Join the most elite fitness community in Indirapuram today.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
          {plansData.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -15, transition: { duration: 0.3 } }}
              className={`glass-card p-10 flex flex-col relative group transition-all duration-500 border-white/5 ${
                plan.recommended ? 'border-brand/40 shadow-[0_0_50px_rgba(168,85,247,0.2)] bg-brand/5' : 'hover:border-brand/30'
              }`}
            >
              {plan.recommended && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-6 py-1.5 bg-accent text-black text-[10px] font-black uppercase rounded shadow-[0_0_15px_rgba(250,204,21,0.5)]">
                  Elite Choice
                </div>
              )}

              <div className="mb-10">
                <h3 className="text-xs font-black uppercase text-neutral-500 tracking-[0.3em] mb-4 group-hover:text-accent transition-colors">{plan.name}</h3>
                <div className="flex items-end gap-1">
                  <span className="text-6xl font-display font-black tracking-tighter">{plan.price}</span>
                  <span className="text-brand font-black mb-3 text-sm">{plan.period}</span>
                </div>
              </div>

              <div className="space-y-5 mb-12 flex-grow">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex gap-4 items-start text-neutral-500 group-hover:text-neutral-200 transition-colors group/item">
                    <Check size={18} className="text-brand shrink-0 group-hover/item:text-accent transition-colors" />
                    <span className="text-sm font-medium tracking-wide">{feature}</span>
                  </div>
                ))}
              </div>

              <button className={`w-full py-5 rounded-lg font-black tracking-[0.2em] uppercase transition-all duration-300 ${
                plan.recommended ? 'bg-brand text-white shadow-[0_0_25px_rgba(168,85,247,0.5)] hover:shadow-[0_0_40px_rgba(168,85,247,0.8)]' : 'bg-white/5 text-white border border-white/10 hover:bg-brand'
              }`}>
                ACQUIRE ACCESS
              </button>

              {/* Decorative Corner LEDs */}
              <div className="absolute top-4 right-4 w-1.5 h-1.5 rounded-full bg-brand animate-pulse opacity-40" />
              <div className="absolute top-4 right-8 w-1.5 h-1.5 rounded-full bg-accent animate-pulse opacity-20" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-brand opacity-5 rounded-full blur-[200px] -translate-x-1/2 -translate-y-1/2" />
    </section>
  );
}
