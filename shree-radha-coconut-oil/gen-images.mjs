import { GoogleGenAI } from "@google/genai";
import fs from 'fs';
import path from 'path';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function generateAndSave(prompt, filename) {
  try {
    console.log(`Generating image for: ${filename}`);
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: prompt,
    });
    
    let saved = false;
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const base64EncodeString = part.inlineData.data;
        const outPath = path.join(process.cwd(), 'public', filename);
        fs.mkdirSync(path.dirname(outPath), { recursive: true });
        fs.writeFileSync(outPath, Buffer.from(base64EncodeString, 'base64'));
        console.log(`Saved ${filename}`);
        saved = true;
        break;
      }
    }
    if (!saved) console.log(`No image data found for ${filename}`);
  } catch (e) {
    console.error(`Error generating ${filename}:`, e);
  }
}

async function main() {
  await generateAndSave('A premium, elegant glass jar of Virgin Coconut Oil with a minimalist label, placed on a rustic wooden table next to a freshly cracked coconut. Natural sunlight, high-end product photography, photorealistic, 4k.', 'virgin-oil.png');
  await generateAndSave('A tall, premium glass bottle of Cooking Coconut Oil with a minimalist label, placed on a clean marble kitchen counter with some fresh herbs. Bright, airy kitchen lighting, high-end product photography, photorealistic, 4k.', 'cooking-oil.png');
}

main();
