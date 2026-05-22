import { motion } from 'motion/react';
import { Award, Zap, Coffee, Gift } from 'lucide-react';

export default function LoyaltyProgram() {
  const punches = 7;
  const maxPunches = 10;

  return (
    <section id="loyalty" className="py-24 px-6 bg-espresso relative overflow-hidden scroll-mt-40 text-white">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <span className="text-white font-semibold tracking-widest uppercase text-sm mb-4 block">
            Elite Circle
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            Lumière <span className="text-gradient">Loyalty</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg font-light">
            Elevate your coffee journey. Collect punches with every visit and unlock exclusive artisanal rewards.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl text-left border border-white/10 shadow-sm"
          >
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-white mb-6">
              <Zap size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4 text-white">Priority Access</h3>
            <p className="text-white/50 text-sm leading-relaxed">
              Skip the queue with our mobile express lines and get exclusive first-tastes of our limited seasonal roasts.
            </p>
          </motion.div>

          {/* Digital Punch Card */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            className="bg-white/5 backdrop-blur-3xl p-8 md:p-10 rounded-[2.5rem] border border-white/20 relative overflow-hidden luxury-shadow row-span-1 lg:row-span-2"
          >
            <div className="flex items-center justify-between mb-10">
              <div>
                <h3 className="text-2xl font-bold font-display text-white">Status: Gold</h3>
                <p className="text-white/60 text-xs font-bold uppercase tracking-widest">3 Punches to next reward</p>
              </div>
              <div className="w-16 h-16 rounded-full border-2 border-white/30 flex items-center justify-center">
                <Award className="text-white" size={32} />
              </div>
            </div>

            <div className="grid grid-cols-5 gap-4 mb-10">
              {Array.from({ length: maxPunches }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className={`aspect-square rounded-2xl flex items-center justify-center transition-all duration-500 shadow-xl ${
                    i < punches 
                    ? 'bg-amber text-white shadow-amber/20' 
                    : 'bg-white/10 border border-white/10 text-white/10'
                  }`}
                >
                  <Coffee size={24} />
                </motion.div>
              ))}
            </div>

            <div className="bg-white/5 border border-white/5 rounded-2xl p-6 flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-warm-glow/20 flex items-center justify-center text-warm-glow">
                <Gift size={24} />
              </div>
              <div className="text-white">
                <p className="text-sm font-bold opacity-60 uppercase">Next Reward</p>
                <p className="font-semibold text-white">Complimentary Botanical Dessert</p>
              </div>
            </div>

            <button className="w-full mt-10 py-4 bg-white text-espresso rounded-2xl font-bold hover:bg-amber hover:text-white transition-all shadow-lg">
              ADD PUNCH VIA QR
            </button>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl text-left border border-white/10 shadow-sm"
          >
            <div className="w-12 h-12 rounded-2xl bg-warm-glow/10 flex items-center justify-center text-warm-glow mb-6">
              <Award size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4 text-white">Member Events</h3>
            <p className="text-white/50 text-sm leading-relaxed">
              Invitations to private cupping sessions and masterclasses with world-champion baristas.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
