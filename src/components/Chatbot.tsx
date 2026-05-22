import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Minus, Maximize2, Bot, Volume2, VolumeX, Mic, MicOff } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { getCafeRecommendation, getCafeSpeech, getCafeRecommendationStream } from '../services/geminiService';

import { CartItem } from '../types';

interface ChatbotProps {
  cartItems: CartItem[];
}

export default function Chatbot({ cartItems }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(true);
  const [isListening, setIsListening] = useState(false);
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model', text: string }[]>([
    { role: 'model', text: 'Welcome to Lumière! Main Lumi hoon. Aaj main aapki coffee journey ko kaise elevate kar sakti hoon?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const currentSourceRef = useRef<AudioBufferSourceNode | null>(null);
  const recognitionRef = useRef<any>(null);

  const [audioCache, setAudioCache] = useState<Record<string, string>>({});
  const [isSpeaking, setIsSpeaking] = useState(false);
  const audioQueueRef = useRef<{base64: string, onEnded?: () => void}[]>([]);
  const isPlayingRef = useRef(false);

  const processQueue = async () => {
    if (isPlayingRef.current || audioQueueRef.current.length === 0) return;
    
    isPlayingRef.current = true;
    const next = audioQueueRef.current.shift()!;
    
    await base64ToAudio(next.base64, () => {
      isPlayingRef.current = false;
      processQueue();
      if (next.onEnded) next.onEnded();
    });
  };

  const queueAudio = (base64: string, onEnded?: () => void) => {
    audioQueueRef.current.push({ base64, onEnded });
    processQueue();
  };

  useEffect(() => {
    // Speak the initial greeting once the component is ready
    if (messages.length === 1 && messages[0].role === 'model') {
      speakResponse(messages[0].text, 0);
    }
  }, []);

  const scrollToBottom = () => {
    // Small delay to ensure the DOM has updated
    setTimeout(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 10);
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleOpenToggle = () => {
    if (isOpen) {
      setIsOpen(false);
      setIsVoiceMode(false);
      if (recognitionRef.current) recognitionRef.current.stop();
      if (currentSourceRef.current) {
        currentSourceRef.current.stop();
        currentSourceRef.current = null;
      }
    } else {
      setIsOpen(true);
    }
  };

  useEffect(() => {
    const handleVoiceTrigger = () => {
      setIsOpen(true);
      setIsMinimized(false);
      setIsVoiceMode(true);
      setIsVoiceEnabled(true);
      // Give time for the animation to complete
      setTimeout(() => {
        startListening();
      }, 500);
    };

    window.addEventListener('trigger-lumi-voice', handleVoiceTrigger);
    return () => window.removeEventListener('trigger-lumi-voice', handleVoiceTrigger);
  }, [isOpen]); // Added isOpen to the dependency array if handleOpenToggle logic depends on it, but handleVoiceTrigger doesn't really need it if it just sets state. Actually, handleVoiceTrigger is fine with [] if startListening is stable. Wait, handleOpenToggle is used in JSX, it needs to be outside.

  const base64ToAudio = async (base64: string, onEnded?: () => void, shouldStopCurrent = false) => {
    try {
      if (shouldStopCurrent && currentSourceRef.current) {
        currentSourceRef.current.stop();
        currentSourceRef.current = null;
      }

      setIsSpeaking(true);
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      const ctx = audioContextRef.current;
      
      // Resume context if suspended (browser policy)
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }

      const binaryString = window.atob(base64);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }
      
      const audioBuffer = ctx.createBuffer(1, len / 2, 24000);
      const channelData = audioBuffer.getChannelData(0);
      const int16Data = new Int16Array(bytes.buffer);
      
      // Fast conversion from Int16 to Float32
      for (let i = 0; i < int16Data.length; i++) {
        channelData[i] = int16Data[i] / 32768;
      }
      
      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      currentSourceRef.current = source;
      
      source.onended = () => {
        setIsSpeaking(false);
        currentSourceRef.current = null;
        if (onEnded) onEnded();
      };
      source.connect(ctx.destination);
      source.start();
    } catch (err) {
      console.error("Audio playback error:", err);
      setIsSpeaking(false);
      currentSourceRef.current = null;
      if (onEnded) onEnded();
    }
  };

  const speakResponse = async (text: string, index: number, isManual: boolean = false) => {
    if (isSpeaking && isManual) return; 
    if (!isVoiceEnabled && !isManual) return;
    
    // Clear queue if it's a new manual request or a new response index
    if (isManual) {
      audioQueueRef.current = [];
      isPlayingRef.current = false;
      if (currentSourceRef.current) {
        currentSourceRef.current.stop();
        currentSourceRef.current = null;
      }
    }

    // Use cached audio if available (based on text content now)
    if (audioCache[text] && !isManual) {
      queueAudio(audioCache[text], () => {
        if (!isManual && isVoiceMode) {
          setTimeout(startListening, 500);
        }
      });
      return;
    }

    const audioBase64 = await getCafeSpeech(text);
    if (audioBase64) {
      setAudioCache(prev => ({ ...prev, [text]: audioBase64 }));
      queueAudio(audioBase64, () => {
        if (!isManual && isVoiceMode) {
          setTimeout(startListening, 500);
        }
      });
    } else if (isManual) {
      // If manual playback failed due to quota, we could show a toast or message
      console.warn("TTS Quota exceeded or failed.");
    }
  };

  const handleSend = async (overrideInput?: string) => {
    const messageToSend = overrideInput || input;
    if (!messageToSend.trim() || isLoading) return;

    const userMsg = messageToSend.trim();
    setInput('');
    const currentMessages = [...messages, { role: 'user' as const, text: userMsg }];
    setMessages(currentMessages);
    setIsLoading(true);

    const history = currentMessages.map(m => ({ role: m.role, text: m.text }));
    
    try {
      const streamResult = await getCafeRecommendationStream(
        userMsg, 
        history, 
        cartItems.map(i => ({ name: i.name, quantity: i.quantity }))
      );

      let fullResponse = '';
      const modelMessageIndex = currentMessages.length;
      
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of (streamResult as any).stream || streamResult) {
        const chunkText = chunk.text;
        fullResponse += chunkText;
        
        setIsLoading(false);

        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[modelMessageIndex] = { ...newMessages[modelMessageIndex], text: fullResponse };
          return newMessages;
        });
      }

      if (fullResponse) {
        speakResponse(fullResponse, modelMessageIndex);
      }
    } catch (error: any) {
      console.error("Chat Error:", error);
      setIsLoading(false);
      
      let errorText = "I apologize, but I'm having a brief connection issue. How else may I assist you?";
      if (error?.message === "Gemini API not configured") {
        errorText = "My botanical intelligence module is currently being configured. While I'm offline, how can I help you manually today?";
      }

      setMessages(prev => [...prev, { role: 'model', text: errorText }]);
    }
  };

  const startListening = () => {
    if (isListening) {
      if (recognitionRef.current) recognitionRef.current.stop();
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Your browser does not support voice input.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'hi-IN'; // Set to Hindi/Hinglish
    recognition.continuous = false;
    recognition.interimResults = false;
    recognitionRef.current = recognition;

    recognition.onstart = () => setIsListening(true);
    recognition.onend = () => {
      setIsListening(false);
      recognitionRef.current = null;
    };
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      handleSend(transcript);
    };

    try {
      recognition.start();
    } catch (err) {
      console.error("Recognition start error:", err);
      setIsListening(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[100]">
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleOpenToggle}
            className="w-16 h-16 rounded-full bg-gradient-to-br from-amber to-caramel text-espresso flex items-center justify-center shadow-2xl luxury-shadow border border-white/20"
          >
            <MessageSquare size={28} />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className={`flex flex-col shadow-[0_20px_50px_rgba(0,0,0,0.5)] rounded-3xl overflow-hidden transition-all duration-300 border border-white/10 ${isMinimized ? 'h-16 w-72' : 'h-[600px] w-96'}`}
            style={{ 
              background: 'linear-gradient(135deg, rgba(0, 33, 11, 0.95), rgba(0, 51, 20, 0.98))',
              backdropFilter: 'blur(30px)' 
            }}
          >
            {/* Header */}
            <div className="p-4 border-b border-white/10 flex items-center justify-between bg-black/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber to-warm-glow flex items-center justify-center text-espresso shadow-lg">
                  <Bot size={22} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-tight text-white uppercase">Lumi AI</h3>
                  <div className="flex items-center gap-1.5">
                    <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${isListening ? 'bg-amber' : 'bg-green-500'}`} />
                    <span className="text-[9px] uppercase font-black tracking-widest text-white/50">
                      {isListening ? 'Listening...' : 'Voice Assistant'}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button 
                  onClick={() => setIsVoiceEnabled(!isVoiceEnabled)} 
                  className={`p-2 rounded-xl transition-colors ${isVoiceEnabled ? 'text-amber bg-amber/10' : 'text-white/30 hover:bg-white/5'}`}
                  title={isVoiceEnabled ? "Mute Voice" : "Enable Voice"}
                >
                  {isVoiceEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
                </button>
                <button onClick={() => setIsMinimized(!isMinimized)} className="p-2 hover:bg-white/5 rounded-xl text-white transition-colors">
                  {isMinimized ? <Maximize2 size={16} /> : <Minus size={16} />}
                </button>
                <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/5 rounded-xl text-white transition-colors">
                  <X size={16} />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Messages */}
                <div className="flex-grow overflow-y-auto p-6 space-y-6 scrollbar-thin scrollbar-thumb-white/10">
                  {messages.map((m, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div className={`max-w-[85%] px-5 py-4 rounded-[1.5rem] text-sm relative group luxury-shadow ${
                        m.role === 'user' 
                          ? 'bg-gradient-to-r from-amber to-caramel text-espresso font-bold rounded-tr-none' 
                          : 'bg-white/5 border border-white/10 rounded-tl-none text-white/90 font-medium'
                      }`}>
                        {m.text}
                      </div>
                    </motion.div>
                  ))}
                  {isLoading && (
                    <div className="flex justify-start">
                      <div className="bg-white/5 border border-white/10 px-5 py-4 rounded-[1.5rem] rounded-tl-none luxury-shadow">
                        <div className="flex gap-1.5">
                          <span className="w-2 h-2 bg-amber rounded-full animate-bounce" />
                          <span className="w-2 h-2 bg-amber rounded-full animate-bounce delay-100" />
                          <span className="w-2 h-2 bg-amber rounded-full animate-bounce delay-200" />
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Footer Input */}
                <div className="p-5 border-t border-white/10 bg-black/40">
                  {isListening && (
                    <div className="flex items-center justify-center mb-4 gap-2">
                       <div className="flex gap-1 h-8 items-center">
                          {[1,2,3,4,5].map(i => (
                            <motion.div
                              key={i}
                              animate={{ height: [8, 24, 8] }}
                              transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.1 }}
                              className="w-1 bg-amber rounded-full"
                            />
                          ))}
                       </div>
                       <span className="text-[10px] font-bold text-amber animate-pulse">LUMI IS LISTENING...</span>
                    </div>
                  )}
                  <form 
                    onSubmit={(e) => { e.preventDefault(); setIsVoiceMode(false); handleSend(); }}
                    className="flex gap-3"
                  >
                    <button
                      type="button"
                      onClick={startListening}
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-300 border ${
                        isListening 
                          ? 'bg-amber text-espresso border-amber shadow-[0_0_20px_rgba(251,191,36,0.3)] animate-pulse' 
                          : 'bg-white/5 text-white/40 border-white/5 hover:border-white/20 hover:text-white'
                      }`}
                    >
                      {isListening ? <Mic size={20} /> : <MicOff size={20} />}
                    </button>
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder={isListening ? "Listening..." : "Ask Lumi anything..."}
                      className="flex-grow bg-white/5 border border-white/5 rounded-2xl px-6 py-3 text-sm focus:outline-none focus:border-amber/50 placeholder-white/20 text-white transition-all"
                    />
                    <button 
                      type="submit"
                      disabled={isLoading || !input.trim()}
                      className="w-12 h-12 rounded-2xl bg-white text-espresso flex items-center justify-center hover:bg-amber hover:text-white transition-all disabled:opacity-30 luxury-shadow"
                    >
                      <Send size={20} />
                    </button>
                  </form>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
