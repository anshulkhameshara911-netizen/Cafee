import { motion } from 'motion/react';
import { GALLERY_IMAGES } from '../constants';
import { Maximize2 } from 'lucide-react';

export default function GallerySection() {
  return (
    <section id="gallery" className="py-24 px-6 bg-espresso scroll-mt-40 text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-white font-semibold tracking-widest uppercase text-sm mb-4 block">
            Visual Atelier
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Aesthetic <span className="text-gradient">Moments</span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto text-lg font-light">
            A glimpse into the cinematic atmosphere and artisanal botanical craft of Lumière.
          </p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_IMAGES.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="relative group rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-shadow"
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-caramel/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-sm">
                <div className="text-center p-6 transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                  <Maximize2 className="text-white mx-auto mb-4" size={32} />
                  <p className="text-xl font-bold font-display text-white">{img.title}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instagram Preview Style Bottom */}
        <div className="mt-24 pt-24 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-2 text-white">Connect Digitally</h3>
            <p className="text-white/50">Follow our daily ritual on Instagram @lumiere.botanical</p>
          </div>
          <button className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl font-bold text-white transition-all flex items-center gap-2">
            FOLLOW US
          </button>
        </div>
      </div>
    </section>
  );
}
