import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 bg-espresso relative overflow-hidden scroll-mt-40 text-white">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-[100px]" />
      
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Quote className="text-white/20 mx-auto mb-6" size={48} />
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Trusted by the <span className="text-gradient">Inspired</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-white/5 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10 luxury-shadow flex flex-col h-full transition-all hover:bg-white/10"
            >
              <div className="flex items-center gap-1 text-amber mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
              <p className="text-white/80 text-lg font-light leading-relaxed mb-8 italic flex-grow">
                "{t.content}"
              </p>
              <div className="flex items-center gap-4 pt-6 border-t border-white/10">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border-2 border-white shadow-md" />
                <div>
                  <h4 className="font-bold text-sm tracking-tight text-white">{t.name}</h4>
                  <p className="text-[10px] text-white/60 uppercase font-bold tracking-widest">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
