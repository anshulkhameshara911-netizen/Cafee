import { motion } from 'motion/react';
import { Coffee, ShoppingBag, Menu, X, Moon, Sun, User, Mic } from 'lucide-react';
import { useState, useEffect } from 'react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenProfile: () => void;
}

export default function Navbar({ cartCount, onOpenCart, onOpenProfile }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Events', href: '#events' },
    { name: 'Reservations', href: '#reservations' },
    { name: 'Loyalty', href: '#loyalty' },
  ];

  return (
    <nav 
      className={`fixed top-24 left-0 right-0 z-50 transition-all duration-700 ${
        isScrolled ? 'py-4 glass shadow-2xl backdrop-blur-2xl' : 'py-8 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3 group cursor-pointer"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-amber rounded-full blur-md opacity-20 group-hover:opacity-40 transition-opacity" />
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber to-caramel flex items-center justify-center shadow-lg relative z-10 transition-transform group-hover:rotate-12">
              <Coffee className="text-white" size={28} />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-display font-black text-2xl tracking-tighter text-gradient leading-none">LUMIÈRE</span>
            <span className={`text-[8px] uppercase tracking-[0.4em] font-bold transition-colors ${isScrolled ? 'text-caramel/40 group-hover:text-amber' : 'text-white/40 group-hover:text-white'}`}>Botanical Atelier</span>
          </div>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link, idx) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-300 relative group ${isScrolled ? 'text-caramel/70 hover:text-amber' : 'text-white/70 hover:text-white'}`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 h-[2px] transition-all duration-300 group-hover:w-full ${isScrolled ? 'w-0 bg-amber' : 'w-0 bg-white'}`} />
            </motion.a>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent('trigger-lumi-voice'))}
            className={`hidden md:flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-500 font-black text-[10px] tracking-widest border group shadow-lg ${
              isScrolled 
              ? 'bg-amber text-espresso border-amber/20 hover:shadow-amber/20 hover:scale-105' 
              : 'bg-white/10 text-white border-white/20 hover:bg-white/20 hover:scale-105 hover:shadow-white/10'
            }`}
          >
            <Mic size={14} className="animate-pulse" />
            LUMI VOICE
          </button>

          <button 
            onClick={onOpenProfile}
            className={`hidden md:flex p-2.5 rounded-xl transition-all duration-300 group border ${isScrolled ? 'bg-caramel/5 hover:bg-amber/10 border-caramel/5 hover:border-amber/30' : 'bg-white/10 hover:bg-white/20 border-white/10 hover:border-white/30'}`}
          >
            <User size={22} className={isScrolled ? 'text-caramel group-hover:text-amber' : 'text-white group-hover:text-white'} />
          </button>

          <button 
            onClick={onOpenCart}
            className={`relative p-2.5 rounded-xl transition-all duration-300 group border ${isScrolled ? 'bg-caramel/5 hover:bg-amber/10 border-caramel/5 hover:border-amber/30' : 'bg-white/10 hover:bg-white/20 border-white/10 hover:border-white/30'}`}
          >
            <ShoppingBag size={22} className={isScrolled ? 'text-caramel group-hover:text-amber' : 'text-white group-hover:text-white'} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-gradient-to-r from-amber to-caramel text-white text-[11px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-lg">
                {cartCount}
              </span>
            )}
          </button>
          
          <button 
            className="lg:hidden p-2.5 rounded-xl bg-caramel/5 text-caramel"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 right-0 glass-dark border-t border-white/10 p-6 flex flex-col gap-4"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-medium tracking-widest uppercase"
            >
              {link.name}
            </a>
          ))}
          <button 
            onClick={() => { setIsMobileMenuOpen(false); onOpenProfile(); }}
            className="text-lg font-medium tracking-widest uppercase flex items-center gap-3 text-amber"
          >
            <User size={20} /> My Profile
          </button>
        </motion.div>
      )}
    </nav>
  );
}
