import { motion, AnimatePresence } from 'motion/react';
import { useState, useMemo } from 'react';
import { Star, Plus, ShoppingCart, Search, Filter, X, ChevronDown, ChevronUp, Leaf, Info } from 'lucide-react';
import { MENU_ITEMS } from '../constants';
import { MenuItem, Category } from '../types';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void;
}

export default function MenuSection({ onAddToCart }: MenuSectionProps) {
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const categories: Category[] = [
    'Espresso', 'Cappuccino', 'Latte', 'Cold Coffee', 'Tea', 'Desserts', 'Special Drinks'
  ];

  const toggleCategory = (cat: Category) => {
    setSelectedCategories(prev => 
      prev.includes(cat) 
        ? prev.filter(c => c !== cat) 
        : [...prev, cat]
    );
  };

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter(item => {
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(item.category);
      const matchesSearch = 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategories, searchQuery]);

  // Animation variants
  const listVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    },
    exit: { 
      opacity: 0, 
      scale: 0.9,
      transition: { duration: 0.2 }
    }
  };

  return (
    <section id="menu" className="relative py-32 px-6 bg-espresso overflow-hidden scroll-mt-40 text-white">
      {/* Background Decor */}
      <div className="absolute top-1/2 left-0 w-[40%] h-[40%] aura-orange opacity-15 -translate-y-1/2 blur-[100px]" />
      <div className="absolute top-1/4 right-0 w-[30%] h-[30%] aura-purple opacity-15 blur-[100px]" />

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber/30 bg-amber/5 mb-6"
          >
            <Star size={12} className="text-amber" />
            <span className="text-amber font-bold tracking-[0.2em] uppercase text-[10px]">
              Botanical Selection
            </span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-bold mb-8 text-white tracking-tight"
          >
            Our Liquid <span className="text-gradient">Artistry</span>
          </motion.h2>
        </div>

        {/* Search and Filters */}
        <div className="max-w-4xl mx-auto mb-16 space-y-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute left-6 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-amber transition-colors">
              <Search size={20} />
            </div>
            <input 
              type="text"
              placeholder="Search for your favorite brew..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-[2.5rem] py-6 pl-16 pr-6 text-white placeholder-white/30 focus:outline-none focus:border-amber/40 focus:ring-4 focus:ring-amber/5 transition-all font-display text-lg"
            />
            <AnimatePresence>
              {searchQuery && (
                <motion.button 
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => setSearchQuery('')}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-caramel/40 hover:text-white transition-colors"
                >
                  <X size={22} />
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategories([])}
              className={`px-8 py-3 rounded-full text-sm font-bold tracking-wide transition-all duration-300 transform relative ${
                selectedCategories.length === 0 
                ? 'bg-gradient-to-r from-amber to-caramel text-white shadow-xl shadow-amber/20' 
                : 'bg-white/5 hover:bg-white/10 text-white/70 border border-white/10'
              }`}
            >
              All
              {selectedCategories.length === 0 && (
                <motion.div layoutId="categoryHighlight" className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-white rounded-full shadow-[0_0_8px_white]" />
              )}
            </motion.button>
            {categories.map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => toggleCategory(cat)}
                className={`px-8 py-3 rounded-full text-sm font-bold tracking-wide transition-all duration-300 transform relative border ${
                  selectedCategories.includes(cat) 
                  ? 'bg-gradient-to-r from-amber to-caramel text-white border-transparent shadow-xl shadow-amber/20' 
                  : 'bg-white/5 hover:bg-white/10 text-white/70 border-white/10'
                }`}
              >
                {cat}
                {selectedCategories.includes(cat) && (
                  <motion.div layoutId={`dot-${cat}`} className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-white rounded-full shadow-[0_0_8px_white]" />
                )}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Menu Grid */}
        {filteredItems.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24"
          >
            <div className="w-20 h-20 bg-caramel/5 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search size={32} className="text-caramel/20" />
            </div>
            <p className="text-xl text-caramel/40 font-bold mb-4">No results found for "{searchQuery}"</p>
            <button 
              onClick={() => { setSearchQuery(''); setSelectedCategories([]); }}
              className="text-amber hover:text-white font-bold uppercase tracking-widest text-xs transition-colors"
            >
              Clear all filters
            </button>
          </motion.div>
        ) : (
          <motion.div 
            variants={listVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  variants={itemVariants}
                  onClick={() => setExpandedId(expandedId === item.id ? null : item.id)}
                  whileHover={{ 
                    y: -12, 
                    transition: { type: "spring", stiffness: 300, damping: 20 }
                  }}
                  className={`glass rounded-[2.5rem] overflow-hidden flex flex-col group h-full transition-all duration-500 cursor-pointer ${
                    expandedId === item.id 
                    ? 'ring-4 ring-amber/30 bg-cream shadow-2xl z-20 scale-[1.02]' 
                    : 'bg-white shadow-lg hover:ring-2 hover:ring-amber/30'
                  }`}
                >
                  <div className="relative h-72 overflow-hidden">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="w-full h-full object-cover transition-transform duration-[2000ms] ease-out group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    
                    {item.isSpecial && (
                      <div className="absolute top-6 left-6 bg-gradient-to-r from-amber to-caramel text-white text-[10px] font-black px-4 py-1.5 rounded-full shadow-lg tracking-widest uppercase">
                        Chef's Selection
                      </div>
                    )}

                    <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                      <div className="flex items-center gap-1.5 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full text-amber shadow-sm">
                        <Star size={14} fill="currentColor" />
                        <span className="text-xs font-bold tracking-tight">{item.rating}</span>
                      </div>
                      
                      <div className="p-2 bg-espresso/10 rounded-full backdrop-blur-md text-espresso/40 group-hover:text-amber transition-colors">
                        {expandedId === item.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                      </div>
                    </div>
                  </div>

                  <div className="p-8 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-2xl font-bold font-display leading-tight group-hover:text-amber transition-colors duration-300 text-espresso">
                        {item.name}
                      </h3>
                    </div>

                    <p className="text-espresso/60 text-sm mb-4 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>

                    <AnimatePresence>
                      {expandedId === item.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="py-4 space-y-4 border-t border-espresso/5 mt-2">
                            <div>
                              <div className="flex items-center gap-2 mb-3">
                                <Leaf size={14} className="text-amber" />
                                <span className="text-[10px] uppercase font-black text-espresso/40 tracking-[0.2em]">Key Elements</span>
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {item.ingredients.map((ing, idx) => (
                                  <span key={idx} className="px-3 py-1 bg-caramel/10 text-espresso/70 text-[10px] font-bold rounded-full border border-caramel/5">
                                    {ing}
                                  </span>
                                ))}
                              </div>
                            </div>
                            
                            <div className="flex items-start gap-3 p-3 bg-amber/5 rounded-2xl border border-amber/10">
                              <Info size={16} className="text-amber shrink-0 mt-0.5" />
                              <p className="text-[11px] text-espresso/70 leading-relaxed italic">
                                Crafted using traditional methods combined with modern botanical science for a truly unique profile.
                              </p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-espresso/5">
                      <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-black text-espresso/30 tracking-widest">Investment</span>
                        <span className="text-2xl font-black text-amber">${item.price.toFixed(2)}</span>
                      </div>
                      <motion.button 
                        whileHover={{ scale: 1.1, rotate: 90 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          onAddToCart(item);
                        }}
                        className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber to-caramel text-white flex items-center justify-center shadow-lg hover:shadow-amber/40 transition-all duration-300"
                      >
                        <Plus size={24} className="stroke-[3px]" />
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
