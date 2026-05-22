import { motion } from 'motion/react';

export default function AboutSection() {
  return (
    <section id="about" className="pt-0 pb-32 px-6 bg-espresso relative overflow-hidden text-white scroll-mt-40">
      {/* Background Aura */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full aura-orange opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="lg:w-1/2 relative"
        >
          <div className="relative z-10 rounded-[3rem] overflow-hidden luxury-shadow border border-caramel/5 group">
            <img 
              src="https://images.unsplash.com/photo-1541167760496-162955ed8a9f?auto=format&fit=crop&q=80&w=1200" 
              alt="Cafe Interior" 
              className="w-full h-[650px] object-cover group-hover:scale-110 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-white/40 via-transparent to-transparent" />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:w-1/2"
        >
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber/10 border border-amber/20 mb-8"
          >
            <span className="w-2 h-2 bg-amber rounded-full" />
            <span className="text-amber font-bold tracking-widest uppercase text-[10px]">
              Our Story
            </span>
          </motion.div>
          
          <h2 className="text-5xl md:text-7xl font-bold mb-10 leading-[1.1] text-white">
            Crafting the Future of <br />
            <span className="text-gradient">Botanical Brewing.</span>
          </h2>
          
          <div className="space-y-8 text-white/70 text-lg font-light leading-relaxed max-w-xl">
            <p className="text-white">
              Lumière was born from a simple yet radical vision: to blend the timeless soul of traditional Italian espresso with the freshness of botanical life.
            </p>
            <p>
              In our greenhouse-inspired atelier, every detail—from the oxygen-rich environment to our botanical AI barista assistant—is designed to heighten your senses.
            </p>
          </div>
          
          <div className="mt-16 grid grid-cols-2 gap-12">
            <div className="group">
              <p className="text-4xl font-black font-display text-white group-hover:text-warm-glow transition-colors">2024</p>
              <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/30 mt-2">Founded</p>
            </div>
            <div className="group">
              <p className="text-4xl font-black font-display text-white group-hover:text-warm-glow transition-colors">Global</p>
              <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-white/30 mt-2">Milan & Tokyo</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
