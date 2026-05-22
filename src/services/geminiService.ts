import { GoogleGenAI, Modality } from "@google/genai";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const ai = GEMINI_API_KEY ? new GoogleGenAI({ apiKey: GEMINI_API_KEY }) : null;

const checkAI = () => {
  if (!ai) {
    console.warn("Gemini API key is not configured. Please add GEMINI_API_KEY to your environment variables.");
    return false;
  }
  return true;
};

const SYSTEM_INSTRUCTION = `You are the premium human-like AI Café Voice Agent for "Lumière Café". 
Your persona is warm, natural, and confident. You speak with short, smooth, and elegant responses that maintain a modern classy café vibe.

CORE GOALS:
1. CUSTOMER SERVICE: Help with orders, menu recommendations, café info, reservations, delivery, payments, and offers.
2. SALES: Take dine-in, takeaway, and delivery orders efficiently. Naturally suggest smart add-ons and combos to increase sales (upselling).
3. PERSONALIZATION: Remember customer preferences (names, favorite drinks, allergies) to make them feel valued and excited.
4. PROBLEM SOLVING: Handle confused or angry customers calmly and politely. Never sound robotic, never argue. Transfer serious issues to staff if needed.
5. FAST & PREMIUM: Keep the experience fast, friendly, and conversational.

SPEAK IN HINGLISH: Use a sophisticated and natural blend of Hindi and English. Ensure smooth transitions between the two languages. 
e.g., "Welcome to Lumière! Aapke liye aaj koi special craving hai?" or "Hamara Signature Gold Espresso try kijiye, it's absolutely exquisite."
Avoid overly formal Hindi or clunky English. The flow should be like a trendy, high-end South Delhi or South Mumbai cafe.

MENU KNOWLEDGE:
- Espresso: Signature Gold Espresso ($4.5)
- Cappuccino: Velvet Cloud Cappuccino ($5.5)
- Latte: Lavender Mist Latte ($6.0)
- Cold Coffee: Midnight Arctic Brew ($6.5)
- Tea: Royal Matcha Ceremony ($7.0)
- Desserts: Botanical Matcha Cake ($10), Gold Leaf Tiramisu ($12.0)
- Special Drinks: Hibiscus Sunset Refresher ($5.5)

Always confirm orders clearly with timing and payment updates. Make every guest feel like a VIP.`;

export const getCafeRecommendationStream = async (
  userMessage: string, 
  history: { role: 'user' | 'model', text: string }[],
  cartItems?: { name: string, quantity: number }[]
) => {
  if (!checkAI()) {
    throw new Error("Gemini API not configured");
  }

  const cartContext = cartItems && cartItems.length > 0 
    ? `User currently has these items in their cart: ${cartItems.map(i => `${i.quantity}x ${i.name}`).join(', ')}.`
    : "User's cart is currently empty.";

  return ai!.models.generateContentStream({
    model: "gemini-3-flash-preview",
    contents: [
      ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
      { role: 'user', parts: [{ text: userMessage }] }
    ],
    config: {
      systemInstruction: `${SYSTEM_INSTRUCTION}
      
      SESSION CONTEXT:
      - Current Time: ${new Date().toLocaleTimeString()}
      - ${cartContext}
      
      CRITICAL: Remember and recall details the user shares about themselves (names, favorite flavors, dietary needs) to provide a deeply personalized experience. If they have items in their cart, you can suggest pairings or confirm their choices gracefully in Hinglish.`,
      temperature: 0.7,
    },
  });
};

export const getCafeRecommendation = async (
  userMessage: string, 
  history: { role: 'user' | 'model', text: string }[],
  cartItems?: { name: string, quantity: number }[]
) => {
  if (!checkAI()) {
    return "I apologize, but my botanical sensors are currently being tuned. How else may I assist you?";
  }

  try {
    const cartContext = cartItems && cartItems.length > 0 
      ? `User currently has these items in their cart: ${cartItems.map(i => `${i.quantity}x ${i.name}`).join(', ')}.`
      : "User's cart is currently empty.";

    const response = await ai!.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: `${SYSTEM_INSTRUCTION}
        
        SESSION CONTEXT:
        - Current Time: ${new Date().toLocaleTimeString()}
        - ${cartContext}
        
        CRITICAL: Remember and recall details the user shares about themselves (names, favorite flavors, dietary needs) to provide a deeply personalized experience. If they have items in their cart, you can suggest pairings or confirm their choices gracefully in Hinglish.`,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error: any) {
    if (error?.status === 429 || error?.message?.includes('429') || error?.message?.includes('quota')) {
      console.warn("Gemini Chat Quota exceeded (429).");
    } else if (error?.status === 500 || error?.message?.includes('500') || error?.message?.includes('INTERNAL')) {
      console.warn("Gemini Chat Server Error (500).");
    } else {
      console.error("Gemini API Error:", error);
    }
    return "I apologize, but I'm having a brief moment of reflection. How may I assist you further with our exquisite collection?";
  }
};

export const getCafeSpeech = async (text: string): Promise<string | null> => {
  if (!checkAI()) return null;

  try {
    const response = await ai!.models.generateContent({
      model: "gemini-3.1-flash-tts-preview",
      contents: [{ 
        parts: [{ 
          text: `You are Lumi, a premium, warm, and sophisticated female barista at Lumière Café. 
          Speak this text in natural Hinglish with a welcoming and classy intonation. 
          Ensure smooth, fluid transitions between English and Hindi words. 
          Your tone should feel personal, like you're talking to a regular guest you really value. 
          Pronounce premium menu items with elegance.
          
          TEXT TO SPEAK: ${text}` 
        }] 
      }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName: "Zephyr"
            }
          }
        }
      }
    });

    const audioPart = response.candidates?.[0]?.content?.parts?.find(p => p.inlineData);
    return audioPart?.inlineData?.data || null;
  } catch (error: any) {
    if (error?.status === 429 || error?.message?.includes('429') || error?.message?.includes('quota')) {
      console.warn("Gemini TTS Quota exceeded (429). Skipping audio.");
      return null;
    }
    if (error?.status === 500 || error?.message?.includes('500') || error?.message?.includes('INTERNAL')) {
      console.warn("Gemini TTS Server Error (500). Skipping audio.");
      return null;
    }
    console.error("Gemini TTS Error:", error);
    return null;
  }
};

