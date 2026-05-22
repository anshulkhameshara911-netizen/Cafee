import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 px-6 bg-espresso scroll-mt-40 text-white">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
        {/* Info Column */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <span className="text-white font-semibold tracking-widest uppercase text-sm mb-4 block">
            Visit Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">
            Lumière is near <br />
            <span className="text-gradient hover:animate-pulse">Everywhere.</span>
          </h2>

          <div className="space-y-10">
            <a 
              href="https://www.google.com/maps/search/?api=1&query=Corso+Vittorio+Emanuele+II,+12,+20121+Milano+MI,+Italy"
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-6 group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white shrink-0 shadow-lg shadow-white/5 group-hover:bg-white group-hover:text-espresso transition-all">
                <MapPin size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2 text-white">Our Atelier</h4>
                <p className="text-white/50 leading-relaxed group-hover:text-white transition-colors">
                  Corso Vittorio Emanuele II, 12<br />
                  20121 Milano MI, Italy
                </p>
              </div>
            </a>

            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-2xl bg-warm-glow/20 flex items-center justify-center text-warm-glow shrink-0 shadow-lg shadow-warm-glow/5">
                <Clock size={24} />
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2 text-white">Service Hours</h4>
                <div className="grid grid-cols-2 gap-x-8 gap-y-1 text-white/50 text-sm">
                  <span>Mon - Fri</span> <span className="text-white/70 text-right">07:00 - 21:00</span>
                  <span>Sat - Sun</span> <span className="text-white/70 text-right">08:00 - 22:00</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex gap-6">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-white shrink-0 shadow-lg shadow-white/5">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-2 text-white">Contact Info</h4>
                  <a href="mailto:ciao@lumiere.cafe" className="block text-white/50 hover:text-white transition-colors">ciao@lumiere.cafe</a>
                  <div className="flex flex-col gap-2 mt-2">
                    <a href="tel:+39021234567" className="flex items-center gap-2 text-white/50 hover:text-white transition-colors">
                      <Phone size={14} /> +39 02 123 4567
                    </a>
                    <a href="https://wa.me/39021234567" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-white hover:text-green-400 transition-colors font-bold text-sm">
                      <MessageSquare size={14} /> WhatsApp Us
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Map Visual Representation / Form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="relative"
        >
          {/* Aesthetic Map Concept */}
          <div className="w-full h-full min-h-[400px] bg-white/5 rounded-[2.5rem] overflow-hidden relative luxury-shadow border border-white/5">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1200')] bg-cover grayscale opacity-10" />
            
            {/* Pulsing Pin */}
            <a 
              href="https://www.google.com/maps/search/?api=1&query=Corso+Vittorio+Emanuele+II,+12,+20121+Milano+MI,+Italy"
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <div className="relative">
                <div className="absolute inset-0 w-32 h-32 bg-white/20 rounded-full animate-ping -translate-x-1/2 -translate-y-1/2" />
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-[0_10px_30px_rgba(255,255,255,0.1)] relative z-10 transition-transform hover:scale-125 duration-500 cursor-pointer">
                  <MapPin className="text-espresso" size={24} />
                </div>
              </div>
            </a>
            
            <div className="absolute bottom-8 left-8 right-8 bg-espresso/60 p-6 rounded-2xl border border-white/10 backdrop-blur-3xl shadow-xl">
              <p className="text-xs font-bold uppercase tracking-widest text-white mb-2">Arriving Soon?</p>
              <p className="text-sm text-white/70 mb-4">Validate your parking or pre-order for immediate botanical service.</p>
              <a 
                href="https://www.google.com/maps/search/?api=1&query=Corso+Vittorio+Emanuele+II,+12,+20121+Milano+MI,+Italy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold inline-flex items-center gap-2 text-white hover:text-warm-glow transition-colors"
              >
                OPEN IN MAPS <Send size={12} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
