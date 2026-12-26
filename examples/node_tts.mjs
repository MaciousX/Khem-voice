/**
 * Minimal Node.js (18+) ElevenLabs Thai Female TTS example using Khem.
 * Voice: Khem - Thai Female Reviewer & Ads (voice_id: En81wtoi0r2WEiUlDTwo)
 *
 * Usage:
 *   ELEVENLABS_API_KEY=your_key node node_tts.mjs
 */
import fs from 'node:fs/promises';

const VOICE_ID = 'En81wtoi0r2WEiUlDTwo';
const MODEL_ID = 'eleven_v4';

const text =
  '[cheerful] รีวิวสกินแคร์ตัวใหม่ล่าสุดค่ะ มีทั้ง Niacinamide และ Hyaluronic Acid ' +
  'ช่วยบูสต์ผิวใสแบบเห็นผลจริง ราคา Flash Sale บน TikTok Shop เหลือแค่ 399 บาท พร้อม Free Shipping ค่ะ';

const apiKey = process.env.ELEVENLABS_API_KEY;
if (!apiKey) {
  throw new Error('Set ELEVENLABS_API_KEY before running.');
}

// eleven_v4 is served by the Text to Dialogue endpoint
const res = await fetch('https://api.elevenlabs.io/v1/text-to-dialogue', {
  method: 'POST',
  headers: {
    'xi-api-key': apiKey,
    'Content-Type': 'application/json',
    Accept: 'audio/mpeg',
  },
  body: JSON.stringify({ model_id: MODEL_ID, inputs: [{ text, voice_id: VOICE_ID }] }),
});

if (!res.ok) {
  throw new Error(`ElevenLabs API error ${res.status}: ${await res.text()}`);
}

const buf = Buffer.from(await res.arrayBuffer());
await fs.writeFile('khem_thailish_demo.mp3', buf);
console.log('Saved khem_thailish_demo.mp3');
