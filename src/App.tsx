import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FallingLeaves from './components/FallingLeaves';
import AboutSection from './components/AboutSection';
import MenuSection from './components/MenuSection';
import GallerySection from './components/GallerySection';
import Testimonials from './components/Testimonials';
import LoyaltyProgram from './components/LoyaltyProgram';
import EventsSection from './components/EventsSection';
import ContactSection from './components/ContactSection';
import ReservationForm from './components/ReservationForm';
import TopBar from './components/TopBar';
import CartDrawer from './components/CartDrawer';
import ProfileDrawer from './components/ProfileDrawer';
import Chatbot from './components/Chatbot';
import AdminDashboard from './components/AdminDashboard';
import { MenuItem, CartItem } from './types';
import { Coffee, Instagram, Twitter, Facebook, ArrowUp, LayoutDashboard } from 'lucide-react';

function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const addToCart = (item: MenuItem) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen selection:bg-amber selection:text-espresso">
      <FallingLeaves />
      <TopBar />
      <Navbar 
        cartCount={cartItems.reduce((s, i) => s + i.quantity, 0)} 
        onOpenCart={() => setIsCartOpen(true)} 
        onOpenProfile={() => setIsProfileOpen(true)}
      />
      
      <main className="pt-52">
        <Hero />
        <AboutSection />
        
        {/* Features / Philosophy Section */}
        <section className="py-24 px-6 bg-espresso border-b border-caramel/5">
          <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 text-center text-white">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-[0_20px_40px_rgba(255,255,255,0.1)]">
                 <Coffee size={32} />
              </div>
              <h3 className="text-2xl font-bold font-display">Artisanal Botanical</h3>
              <p className="text-white/50 font-light leading-relaxed">
                Small-batch precision meets high-altitude Arabica beans, nurtured in our lush greenhouse environments.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="space-y-4"
            >
              <div className="w-16 h-16 bg-warm-glow/20 rounded-2xl flex items-center justify-center text-warm-glow mx-auto mb-6 shadow-[0_20px_40px_rgba(116,198,157,0.1)]">
                 <div className="w-8 h-8 rounded-full border-2 border-current flex items-center justify-center">
                   <div className="w-4 h-4 bg-current rounded-full" />
                 </div>
              </div>
              <h3 className="text-2xl font-bold font-display">Vibrant Space</h3>
              <p className="text-white/50 font-light leading-relaxed">
                Designed for connection. A botanical haven where nature and architecture blend for the ultimate calm.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-4"
            >
              <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-[0_20px_40px_rgba(255,255,255,0.05)]">
                 <div className="w-8 h-8 border-2 border-current rounded-lg flex items-center justify-center">
                    <span className="font-bold text-xs uppercase">Bio</span>
                 </div>
              </div>
              <h3 className="text-2xl font-bold font-display">Smart Harmony</h3>
              <p className="text-white/50 font-light leading-relaxed">
                Personalized wellness through our AI assistant Lumi, balancing your brew with botanical natural frequency.
              </p>
            </motion.div>
          </div>
        </section>

        <MenuSection onAddToCart={addToCart} />
        <GallerySection />
        <Testimonials />
        <ReservationForm />
        <LoyaltyProgram />
        <EventsSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <footer className="bg-espresso pt-24 pb-12 px-6 border-t border-white/5 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-8 h-8 rounded-full bg-caramel flex items-center justify-center text-white">
                  <Coffee size={18} />
                </div>
                <span className="font-display font-bold text-xl tracking-tighter text-gradient">LUMIÈRE</span>
              </div>
              <p className="text-white/40 text-sm leading-relaxed mb-8">
                Cultivating tomorrow's moments, one exquisite botanical cup at a time.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white hover:text-espresso transition-all">
                  <Instagram size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white hover:text-espresso transition-all">
                  <Twitter size={18} />
                </a>
                <a href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white hover:text-espresso transition-all">
                  <Facebook size={18} />
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-8 uppercase text-xs tracking-[0.2em]">Our Atelier</h4>
              <ul className="space-y-4 text-white/50 text-sm">
                <li>
                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=Corso+Vittorio+Emanuele+II,+12,+20121+Milano+MI,+Italy" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    12 Corso Vittorio Emanuele II, Milan
                  </a>
                </li>
                <li>
                  <a href="mailto:growth@lumiere.cafe" className="hover:text-white transition-colors">
                    growth@lumiere.cafe
                  </a>
                </li>
                <li>
                  <div className="flex flex-col gap-1">
                    <a href="tel:+39021234567" className="hover:text-white transition-colors flex items-center gap-2">
                       +39 02 123 4567
                    </a>
                    <a href="https://wa.me/39021234567" target="_blank" rel="noopener noreferrer" className="text-white hover:text-green-400 transition-colors flex items-center gap-2 font-bold">
                       WhatsApp Support
                    </a>
                  </div>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-8 uppercase text-xs tracking-[0.2em]">Quick Links</h4>
              <ul className="space-y-4 text-white/50 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Digital Menu</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Gift Cards</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Wholesale</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-8 uppercase text-xs tracking-[0.2em]">Newsletter</h4>
              <p className="text-white/40 text-sm mb-6">Join our circle for exclusive roasts and botanical events.</p>
              <div className="flex gap-2">
                <input 
                  type="email" 
                  placeholder="Your email" 
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm flex-grow focus:outline-none focus:border-white text-white"
                />
                <button className="px-4 py-2 bg-white text-espresso rounded-xl font-bold text-sm hover:bg-white/90 transition-colors">JOIN</button>
              </div>
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-white/20 text-xs text-center md:text-left">
            <div className="flex flex-col gap-2">
              <p>© 2024 Lumière Café. All rights reserved.</p>
              <Link to="/admin" className="text-white/10 hover:text-white/40 transition-colors flex items-center gap-1 justify-center md:justify-start">
                <LayoutDashboard size={10} />
                Admin Dashboard
              </Link>
            </div>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white/40">Privacy Policy</a>
              <a href="#" className="hover:text-white/40">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onAddToCart={addToCart}
        onClearCart={clearCart}
      />

      <ProfileDrawer 
        isOpen={isProfileOpen} 
        onClose={() => setIsProfileOpen(false)} 
      />

      <Chatbot cartItems={cartItems} />

      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-28 right-8 w-12 h-12 glass shadow-2xl rounded-full flex items-center justify-center text-caramel z-[90] hover:bg-caramel hover:text-espresso transition-all"
          >
            <ArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
