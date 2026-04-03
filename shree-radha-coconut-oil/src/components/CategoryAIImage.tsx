import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';

const CATEGORY_PROMPTS: Record<string, string> = {
  'Oil': 'A premium elegant glass jar of organic coconut oil. Minimalist white label with gold text "Shree Radha". Placed on a clean white marble counter next to a freshly cracked coconut and green palm leaves. Bright, airy lighting, high-end product photography, photorealistic, 4k.',
  'Hair Care': 'A premium pump bottle of coconut hair care serum. Minimalist white label with gold text "Shree Radha". Placed on a clean white marble counter next to a freshly cracked coconut and green palm leaves. Bright, airy lighting, high-end product photography, photorealistic, 4k.',
  'Cooking': 'A premium tall glass bottle of cooking coconut oil. Minimalist white label with gold text "Shree Radha". Placed on a clean white marble counter next to a freshly cracked coconut and green palm leaves. Bright, airy lighting, high-end product photography, photorealistic, 4k.',
  'Combo': 'A beautiful gift set of three premium coconut oil products in glass jars and bottles. Minimalist white labels with gold text "Shree Radha". Placed on a clean white marble counter next to a freshly cracked coconut and green palm leaves. Bright, airy lighting, high-end product photography, photorealistic, 4k.',
  'Skincare': 'A premium cosmetic jar of coconut skincare cream. Minimalist white label with gold text "Shree Radha". Placed on a clean white marble counter next to a freshly cracked coconut and green palm leaves. Bright, airy lighting, high-end product photography, photorealistic, 4k.',
  'Wellness': 'A premium amber glass apothecary bottle of coconut wellness supplement. Minimalist white label with gold text "Shree Radha". Placed on a clean white marble counter next to a freshly cracked coconut and green palm leaves. Bright, airy lighting, high-end product photography, photorealistic, 4k.',
  'Baby Care': 'A premium gentle pump bottle of baby coconut oil. Minimalist white label with gold text "Shree Radha". Placed on a clean white marble counter next to a freshly cracked coconut and green palm leaves. Bright, airy lighting, high-end product photography, photorealistic, 4k.',
  'Beverage': 'A premium glass bottle of fresh coconut water. Minimalist white label with gold text "Shree Radha". Placed on a clean white marble counter next to a freshly cracked coconut and green palm leaves. Bright, airy lighting, high-end product photography, photorealistic, 4k.',
  'Pet Care': 'A premium bottle of coconut pet care shampoo. Minimalist white label with gold text "Shree Radha". Placed on a clean white marble counter next to a freshly cracked coconut and green palm leaves. Bright, airy lighting, high-end product photography, photorealistic, 4k.',
  'Home': 'A premium coconut shell candle. Minimalist white label with gold text "Shree Radha". Placed on a clean white marble counter next to a freshly cracked coconut and green palm leaves. Bright, airy lighting, high-end product photography, photorealistic, 4k.',
  'Men\'s Care': 'A premium matte black dropper bottle of coconut beard oil. Minimalist white label with gold text "Shree Radha". Placed on a clean white marble counter next to a freshly cracked coconut and green palm leaves. Bright, airy lighting, high-end product photography, photorealistic, 4k.',
  'Story': 'A beautiful, cinematic, high-quality close-up of a fresh organic coconut split in half with splashing pure coconut water, set against a lush tropical forest background in Rishikesh, sunlight filtering through the leaves, photorealistic, 4k.'
};

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1611078813455-8461159c3952?auto=format&fit=crop&q=80&w=800';

// IndexedDB Helper to bypass 5MB localStorage limit
const initDB = (): Promise<IDBDatabase> => {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('AIImageCache', 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore('images');
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
};

const saveToDB = async (key: string, data: string) => {
  try {
    const db = await initDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('images', 'readwrite');
      const store = tx.objectStore('images');
      store.put(data, key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  } catch (e) {
    console.warn("IndexedDB save failed", e);
  }
};

const getFromDB = async (key: string): Promise<string | null> => {
  try {
    const db = await initDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction('images', 'readonly');
      const store = tx.objectStore('images');
      const request = store.get(key);
      request.onsuccess = () => resolve(request.result || null);
      request.onerror = () => reject(request.error);
    });
  } catch (e) {
    console.warn("IndexedDB get failed", e);
    return null;
  }
};

// Global queue to prevent concurrent API rate limits
const queue: (() => Promise<void>)[] = [];
let isProcessing = false;

const processQueue = async () => {
  if (isProcessing || queue.length === 0) return;
  isProcessing = true;
  while (queue.length > 0) {
    const task = queue.shift();
    if (task) {
      await task();
      await new Promise(r => setTimeout(r, 1500)); // 1.5s delay between generations
    }
  }
  isProcessing = false;
};

export default function CategoryAIImage({ category, alt, className = "" }: { category: string, alt: string, className?: string }) {
  const [src, setSrc] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const generate = async () => {
      const prompt = CATEGORY_PROMPTS[category];
      if (!prompt) {
        if (mounted) {
          setSrc(FALLBACK_IMAGE);
          setLoading(false);
        }
        return;
      }

      const cacheKey = `ai_img_cat_${category.replace(/\s+/g, '_')}`;
      const cached = await getFromDB(cacheKey);
      
      if (cached) {
        if (mounted) {
          setSrc(cached);
          setLoading(false);
        }
        return;
      }

      // Enqueue generation
      queue.push(async () => {
        if (!mounted) return;
        try {
          // Re-check cache in case another component generated it while waiting
          const lateCached = await getFromDB(cacheKey);
          if (lateCached) {
            setSrc(lateCached);
            setLoading(false);
            return;
          }

          const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
          const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash-image',
            contents: prompt,
          });
          
          if (response.candidates?.[0]?.content?.parts) {
            for (const part of response.candidates[0].content.parts) {
              if (part.inlineData) {
                const dataUrl = `data:image/png;base64,${part.inlineData.data}`;
                if (mounted) {
                  setSrc(dataUrl);
                  setLoading(false);
                }
                await saveToDB(cacheKey, dataUrl);
                break;
              }
            }
          }
        } catch (err) {
          console.error(`Failed to generate image for ${category}`, err);
          if (mounted) {
            setSrc(FALLBACK_IMAGE);
            setLoading(false);
          }
        }
      });
      
      processQueue();
    };

    generate();

    return () => {
      mounted = false;
    };
  }, [category]);

  return (
    <div className={`relative overflow-hidden bg-secondary ${className}`}>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-secondary animate-pulse z-10">
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <span className="text-xs font-bold text-primary tracking-wider uppercase text-center px-2">Generating AI Image</span>
          </div>
        </div>
      )}
      {src && (
        <img 
          src={src} 
          alt={alt} 
          className={`w-full h-full object-cover transition-opacity duration-700 ${loading ? 'opacity-0' : 'opacity-100'}`} 
          referrerPolicy="no-referrer"
        />
      )}
    </div>
  );
}
