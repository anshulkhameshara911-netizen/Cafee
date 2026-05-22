import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Mic } from 'lucide-react';
import { useState, useEffect } from 'react';

const HEADLINES = [
  {
    top: "Botanical Roastery.",
    bottom: "Pure Harmony.",
    description: "Discover a sanctuary where high-altitude beans meet lush conservatory environments. Every sip is a return to nature."
  },
  {
    top: "Fresh Coffee.",
    bottom: "Cozy Moments.",
    description: "Experience the future of brewing. Where Italian tradition meets technical precision in a space designed for the senses."
  },
  {
    top: "Brewed With",
    bottom: "True Passion.",
    description: "Every bean is a masterclass in flavor. Discover the high-altitude roasts that are changing the coffee landscape."
  }
];

export default function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % HEADLINES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const triggerVoice = () => {
    window.dispatchEvent(new CustomEvent('trigger-lumi-voice'));
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Dynamic Background Auras & Imagery */}
      <div className="absolute inset-0 z-0 text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541167760496-162955ed8a9f?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center brightness-50" />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]" />
        
        {/* Animated Vibrant Blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] aura-orange animate-pulse-slow opacity-20" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] aura-purple animate-pulse-slow opacity-15" />
        
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-espresso" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.8, ease: [0.2, 1, 0.3, 1] }}
          >
            <span className="inline-block text-white font-bold tracking-[0.3em] uppercase mb-6 text-sm flex items-center justify-center gap-3">
              <span className="w-8 h-[1px] bg-white/50" />
              Est. 2024 • Botanical Roastery
              <span className="w-8 h-[1px] bg-white/50" />
            </span>
            <h1 className="text-6xl md:text-8xl font-display font-bold leading-tight mb-8 text-white drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]">
              {HEADLINES[index].top}<br />
              <span className="text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]">{HEADLINES[index].bottom}</span>
            </h1>
            <p className="text-white text-lg md:text-xl font-light max-w-2xl mx-auto mb-12 leading-relaxed h-[60px] drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
              {HEADLINES[index].description}
            </p>
          </motion.div>
        </AnimatePresence>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <button 
            onClick={triggerVoice}
            className="w-full md:w-auto px-10 py-5 bg-white text-espresso hover:bg-amber hover:text-white border border-white/40 font-black rounded-full flex items-center justify-center gap-3 transition-all duration-500 group shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:shadow-[0_0_50px_rgba(251,191,36,0.5)]"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-espresso rounded-full animate-ping opacity-20 group-hover:bg-white" />
              <Mic size={22} className="relative z-10 transition-transform group-hover:scale-110" />
            </div>
            TALK TO LUMI
          </button>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
      >
        <span className="text-[10px] uppercase tracking-widest font-bold">Discover</span>
        <ChevronDown size={20} />
      </motion.div>
    </section>
  );
}
