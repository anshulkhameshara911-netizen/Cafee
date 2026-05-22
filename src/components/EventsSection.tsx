import { motion } from 'motion/react';
import { Music, Coffee, Mic, ArrowRight } from 'lucide-react';
import { UPCOMING_EVENTS } from '../constants';

export default function EventsSection() {
  const getIcon = (type: string) => {
    switch (type) {
      case 'music': return <Music size={24} />;
      case 'coffee': return <Coffee size={24} />;
      case 'mic': return <Mic size={24} />;
      default: return <Coffee size={24} />;
    }
  };

  return (
    <section id="events" className="py-24 px-6 bg-espresso scroll-mt-40 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <span className="text-white font-semibold tracking-widest uppercase text-sm mb-4 block">
              Experience More
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Upcoming <span className="text-gradient">Atelier Events</span>
            </h2>
          </div>
          <p className="text-white/50 max-w-sm text-sm">
            Curated gatherings designed to spark conversation and celebrate the culture of the botanical craft.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {UPCOMING_EVENTS.map((event, idx) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white/5 p-8 rounded-[2.5rem] border border-white/10 relative overflow-hidden hover:border-white/30 transition-all hover:shadow-xl"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/10 to-transparent rounded-bl-full" />
              
              <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-espresso mb-8 transition-transform group-hover:scale-110 shadow-sm">
                {getIcon(event.icon)}
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-2xl font-bold font-display mb-2 text-white">{event.title}</h3>
                  <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-white">
                    <span>{event.date}</span>
                    <span className="w-1 h-1 rounded-full bg-white/20" />
                    <span className="text-white/40">{event.time}</span>
                  </div>
                </div>
                
                <p className="text-white/50 text-sm leading-relaxed">
                  {event.description}
                </p>
                
                <button className="pt-4 flex items-center gap-2 text-sm font-bold text-white hover:text-amber transition-colors">
                  LEARN MORE <ArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
