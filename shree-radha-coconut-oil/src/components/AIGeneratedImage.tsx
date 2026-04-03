import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';

let ai: GoogleGenAI | null = null;
try {
  if (process.env.GEMINI_API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
} catch (e) {
  console.error("Failed to initialize Gemini API", e);
}

interface AIGeneratedImageProps {
  prompt?: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
}

export default function AIGeneratedImage({ prompt, fallbackSrc, alt, className = "" }: AIGeneratedImageProps) {
  const [src, setSrc] = useState(fallbackSrc);
  const [loading, setLoading] = useState(!!prompt);

  useEffect(() => {
    if (!prompt || !ai) {
      setLoading(false);
      return;
    }

    const generate = async () => {
      try {
        // Check cache first to avoid regenerating on every render
        const cacheKey = `ai_img_${prompt.replace(/[^a-zA-Z0-9]/g, '').substring(0, 30)}`;
        const cached = localStorage.getItem(cacheKey);
        if (cached) {
          setSrc(cached);
          setLoading(false);
          return;
        }

        const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash-image',
          contents: prompt,
        });
        
        if (response.candidates?.[0]?.content?.parts) {
          for (const part of response.candidates[0].content.parts) {
            if (part.inlineData) {
              const base64EncodeString = part.inlineData.data;
              const dataUrl = `data:image/png;base64,${base64EncodeString}`;
              setSrc(dataUrl);
              try {
                localStorage.setItem(cacheKey, dataUrl);
              } catch (e) {
                console.warn("LocalStorage full, couldn't cache image");
              }
              break;
            }
          }
        }
      } catch (error) {
        console.error("Failed to generate image", error);
      } finally {
        setLoading(false);
      }
    };
    generate();
  }, [prompt]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-200 animate-pulse z-10">
          <div className="flex flex-col items-center gap-2">
            <div className="w-6 h-6 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <span className="text-xs font-medium text-gray-500 text-center px-2">Generating AI Image...</span>
          </div>
        </div>
      )}
      <img 
        src={src} 
        alt={alt} 
        className={`w-full h-full object-cover transition-opacity duration-700 ${loading ? 'opacity-0' : 'opacity-100'}`} 
        referrerPolicy="no-referrer"
      />
    </div>
  );
}
