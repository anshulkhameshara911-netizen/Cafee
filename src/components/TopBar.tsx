import { motion } from 'motion/react';
import { ShoppingBag, Calendar, ArrowRight } from 'lucide-react';

export default function TopBar() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl h-16 bg-espresso/80 backdrop-blur-xl z-[100] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex items-center rounded-full px-8 transition-all duration-300 hover:w-[92%]">
      <div className="w-full flex items-center justify-between">
        <div className="flex items-center gap-6 sm:gap-10">
          <button 
            onClick={() => scrollTo('menu')} 
            className="flex items-center gap-3 text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-white hover:text-amber transition-colors group"
          >
            <div className="p-1.5 bg-white/10 rounded-full group-hover:bg-white/20 transition-colors">
              <ShoppingBag size={16} className="text-white" />
            </div>
            <span className="hidden xs:inline">Order Online</span>
            <span className="xs:hidden">Order</span>
            <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all hidden sm:block" />
          </button>
          
          <div className="h-6 w-px bg-white/20" />
          
          <button 
            onClick={() => scrollTo('reservations')} 
            className="flex items-center gap-3 text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-white hover:text-amber transition-colors group"
          >
            <div className="p-1.5 bg-white/10 rounded-full group-hover:bg-white/20 transition-colors">
              <Calendar size={16} className="text-white" />
            </div>
            <span className="hidden xs:inline">Book a Table</span>
            <span className="xs:hidden">Book</span>
            <ArrowRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all hidden sm:block" />
          </button>
        </div>
        
        <div className="hidden lg:flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/5 backdrop-blur-md">
            <span className="w-2 h-2 bg-amber rounded-full animate-pulse shadow-[0_0_8px_rgba(255,255,255,0.6)]" />
            <p className="text-[10px] font-black text-white/90 uppercase tracking-[0.3em]">
              Now Brewing: Seasonal Ethiopian Floral
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
