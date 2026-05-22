import { motion, AnimatePresence } from 'motion/react';
import { X, User, Mail, Phone, MapPin, Save, Coffee, Heart, Bell } from 'lucide-react';
import { useState, useEffect } from 'react';
import { UserProfile } from '../types';

interface ProfileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const DEFAULT_PROFILE: UserProfile = {
  name: '',
  email: '',
  phone: '',
  address: '',
  preferences: {
    favoriteDrink: '',
    notificationsEnabled: true,
  },
};

export default function ProfileDrawer({ isOpen, onClose }: ProfileDrawerProps) {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success'>('idle');

  useEffect(() => {
    const savedProfile = localStorage.getItem('lumiere_user_profile');
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
  }, [isOpen]);

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      localStorage.setItem('lumiere_user_profile', JSON.stringify(profile));
      setIsSaving(false);
      setSaveStatus('success');
      setTimeout(() => setSaveStatus('idle'), 3000);
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-espresso/60 backdrop-blur-md z-[100]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-espresso border-l border-white/5 z-[101] shadow-2xl overflow-y-auto"
          >
            <div className="p-8">
              <div className="flex items-center justify-between mb-12">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-caramel/10 flex items-center justify-center text-caramel">
                    <User size={24} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold font-display text-caramel">Your Profile</h2>
                    <p className="text-[10px] uppercase tracking-widest text-caramel/40 font-bold">Personalize your experience</p>
                  </div>
                </div>
                <button 
                  onClick={onClose}
                  className="p-2 hover:bg-white/5 rounded-full transition-colors text-caramel/40"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-8">
                {/* Basic Info */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-caramel/30 mb-2">Basic Information</h3>
                  
                  <div className="space-y-4">
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-caramel/40 group-focus-within:text-caramel transition-colors">
                        <User size={18} />
                      </div>
                      <input 
                        type="text"
                        placeholder="Full Name"
                        value={profile.name}
                        onChange={(e) => setProfile({...profile, name: e.target.value})}
                        className="w-full bg-caramel/5 border border-caramel/10 rounded-2xl py-4 pl-12 pr-4 text-cream placeholder-caramel/20 focus:outline-none focus:border-caramel/40 transition-all font-display"
                      />
                    </div>

                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-caramel/40 group-focus-within:text-caramel transition-colors">
                        <Mail size={18} />
                      </div>
                      <input 
                        type="email"
                        placeholder="Email Address"
                        value={profile.email}
                        onChange={(e) => setProfile({...profile, email: e.target.value})}
                        className="w-full bg-caramel/5 border border-caramel/10 rounded-2xl py-4 pl-12 pr-4 text-cream placeholder-caramel/20 focus:outline-none focus:border-caramel/40 transition-all font-display"
                      />
                    </div>

                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-caramel/40 group-focus-within:text-caramel transition-colors">
                        <Phone size={18} />
                      </div>
                      <input 
                        type="tel"
                        placeholder="Phone Number"
                        value={profile.phone}
                        onChange={(e) => setProfile({...profile, phone: e.target.value})}
                        className="w-full bg-caramel/5 border border-caramel/10 rounded-2xl py-4 pl-12 pr-4 text-cream placeholder-caramel/20 focus:outline-none focus:border-caramel/40 transition-all font-display"
                      />
                    </div>

                    <div className="relative group">
                      <div className="absolute left-4 top-4 text-caramel/40 group-focus-within:text-caramel transition-colors">
                        <MapPin size={18} />
                      </div>
                      <textarea 
                        placeholder="Delivery Address"
                        rows={3}
                        value={profile.address}
                        onChange={(e) => setProfile({...profile, address: e.target.value})}
                        className="w-full bg-caramel/5 border border-caramel/10 rounded-2xl py-4 pl-12 pr-4 text-cream placeholder-caramel/20 focus:outline-none focus:border-caramel/40 transition-all font-display resize-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Preferences */}
                <div className="space-y-4">
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-caramel/30 mb-2">Taste Profile</h3>
                  
                  <div className="space-y-4">
                    <div className="relative group">
                      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-caramel/40 group-focus-within:text-caramel transition-colors">
                        <Heart size={18} />
                      </div>
                      <input 
                        type="text"
                        placeholder="Your Favorite Drink"
                        value={profile.preferences?.favoriteDrink || ''}
                        onChange={(e) => setProfile({
                          ...profile, 
                          preferences: { 
                            ...profile.preferences!, 
                            favoriteDrink: e.target.value 
                          }
                        })}
                        className="w-full bg-caramel/5 border border-caramel/10 rounded-2xl py-4 pl-12 pr-4 text-cream placeholder-caramel/20 focus:outline-none focus:border-caramel/40 transition-all font-display"
                      />
                    </div>

                    <div 
                      onClick={() => setProfile({
                        ...profile, 
                        preferences: { 
                          ...profile.preferences!, 
                          notificationsEnabled: !profile.preferences?.notificationsEnabled 
                        }
                      })}
                      className="flex items-center justify-between p-4 bg-caramel/5 border border-caramel/10 rounded-2xl cursor-pointer hover:bg-caramel/10 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <Bell size={18} className="text-caramel/40" />
                        <span className="text-sm font-bold text-cream">Order Status Notifications</span>
                      </div>
                      <div className={`w-10 h-6 rounded-full transition-all flex items-center px-1 ${profile.preferences?.notificationsEnabled ? 'bg-caramel' : 'bg-white/10'}`}>
                        <div className={`w-4 h-4 bg-white rounded-full transition-transform ${profile.preferences?.notificationsEnabled ? 'translate-x-4' : 'translate-x-0'}`} />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-12">
                  <button 
                    onClick={handleSave}
                    disabled={isSaving}
                    className={`w-full py-5 rounded-2xl flex items-center justify-center gap-3 font-bold transition-all ${
                      saveStatus === 'success' ? 'bg-green-500 text-white' : 'bg-caramel text-espresso hover:bg-amber'
                    }`}
                  >
                    {isSaving ? (
                      <div className="w-5 h-5 border-2 border-espresso/20 border-t-espresso rounded-full animate-spin" />
                    ) : saveStatus === 'success' ? (
                      'SAVED SUCCESSFULLY!'
                    ) : (
                      <>
                        <Save size={20} />
                        SAVE PROFILE
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
