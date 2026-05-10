import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -100 }}
          transition={{ duration: 1, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] bg-black flex items-center justify-center gap-4 flex-col"
        >
          <motion.div 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: [0.5, 1.2, 1], opacity: 1 }}
            transition={{ duration: 1 }}
            className="w-20 h-20 bg-brand flex items-center justify-center rounded-xl relative overflow-hidden"
          >
            <span className="text-white font-black text-4xl relative z-10">F</span>
            <div className="absolute inset-x-0 bottom-0 h-1.5 bg-accent shadow-[0_0_15px_rgba(250,204,21,1)]" />
          </motion.div>
          
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 240 }}
            className="h-1 bg-white/5 rounded-full overflow-hidden relative border border-white/10"
          >
            <motion.div 
              animate={{ x: ['-100%', '100%'] }}
              transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-brand to-transparent"
            />
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[10px] font-black tracking-[0.8em] text-neutral-600 uppercase"
          >
            Configuring Verse
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
