// Check a Thai voiceover script, estimate its length, then (only with --yes)
// generate it with ElevenLabs eleven_v4. Node.js 18+, no packages.
//
//   node thai-tts.mjs --text "สวัสดีค่ะ วันนี้มีของดีมาบอกต่อค่ะ"
//   node thai-tts.mjs --file script.txt --mood excited --out ad.mp3 --yes
//
// Without --yes nothing is sent and no credits are used.
import { readFile, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';

const VOICES = {
  khem: { id: 'En81wtoi0r2WEiUlDTwo', gender: 'female' }, // Khem - Thai Female Reviewer & Ads
  sawasdee: { id: 'LILq5yR811xnLoaLrdK1', gender: 'male' }, // Sawasdee - Thai Narrator & Reviewer
};
// Fitted on 14 Khem eleven_v4 clips: 5% average error, 13% at worst. Lists with many pauses run slower.
const CHARS_PER_SECOND = 12.2; // spaces excluded
const SECONDS_PER_SPACE = 0.24;
const MAX_CHARS = 2000; // per-request limit ElevenLabs recommends for text-to-dialogue
const LONG_RUN = 60; // Thai characters in a row with no space to breathe

const { values: opt } = parseArgs({
  options: {
    text: { type: 'string' },
    file: { type: 'string' },
    voice: { type: 'string', default: 'khem' },
    gender: { type: 'string' }, // female | male, only needed with a raw voice_id
    mood: { type: 'string' },
    out: { type: 'string', default: 'thai-voiceover.mp3' },
    takes: { type: 'string', default: '1' },
    yes: { type: 'boolean', default: false },
  },
});

function fail(message) {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

if (!opt.text === !opt.file) fail('pass exactly one of --text or --file');
let text = (opt.text ?? (await readFile(opt.file, 'utf8'))).replace(/^\uFEFF/, '').trim();
if (opt.mood) text = `[${opt.mood.replace(/[[\]]/g, '')}] ${text}`;

const known = VOICES[opt.voice.toLowerCase()];
if (!known && !/^[A-Za-z0-9]{20}$/.test(opt.voice)) {
  fail(`unknown voice "${opt.voice}". Use khem, sawasdee, or a 20-character ElevenLabs voice_id`);
}
const voiceId = known?.id ?? opt.voice;
const gender = known?.gender ?? opt.gender;
const takes = Number(opt.takes);
if (!Number.isInteger(takes) || takes < 1 || takes > 4) fail('--takes must be 1 to 4');

const spoken = text.replace(/\[[^\]]*\]/g, ' ').trim();
const spokenChars = [...spoken.replace(/\s/g, '')].length;
const spaces = (spoken.match(/\s+/g) ?? []).length;
const seconds = spokenChars / CHARS_PER_SECOND + spaces * SECONDS_PER_SPACE;
if (!spokenChars) fail('the script is empty');

const warnings = [];
if (!/[\u0E00-\u0E7F]/.test(spoken)) warnings.push('No Thai text found.');
if (/นะค่ะ/.test(spoken)) warnings.push('"นะค่ะ" is a misspelling. Write "นะคะ".');
if (gender === 'female' && /ครับ/.test(spoken)) warnings.push('Female voice, but the script says "ครับ". Use "ค่ะ" (statement) or "คะ" (question, and after "นะ").');
if (gender === 'male' && /ค่ะ|นะคะ/.test(spoken)) warnings.push('Male voice, but the script says "ค่ะ/คะ". Use "ครับ".');
const tags = text.match(/\[[^\]]*\]/g) ?? [];
if (tags.length > 1) warnings.push(`${tags.length} mood tags (${tags.join(' ')}). One at the very start usually sounds more natural.`);
else if (tags.length === 1 && !text.startsWith('[')) warnings.push('The mood tag is not at the start of the script.');
for (const run of spoken.match(/[\u0E00-\u0E7F]+/g) ?? []) {
  if (run.length > LONG_RUN) warnings.push(`No breathing space for ${run.length} characters: "${run.slice(0, 24)}…". Add a space where a speaker would pause.`);
}
const listen = [...new Set(spoken.match(/[0-9๐-๙][0-9๐-๙,.%:/-]*|(?:[ก-ฮ]{1,4}\.)+|[A-Za-z][A-Za-z0-9&'-]*/g) ?? [])];

const chars = [...text].length;
console.log(`Voice:      ${opt.voice} (${voiceId})`);
console.log(`Length:     ${spokenChars} spoken characters, about ${seconds.toFixed(1)} s`);
console.log(`To send:    ${chars} characters x ${takes} take(s) = ${chars * takes}`);
for (const w of warnings) console.log(`WARNING:    ${w}`);
if (listen.length) console.log(`Listen for: ${listen.join(' | ')}`);
if (chars > MAX_CHARS) fail(`over ${MAX_CHARS} characters. Split the script at a paragraph break`);

if (!opt.yes) {
  console.log('Dry run: nothing sent, no credits used. Add --yes to generate.');
  process.exit(0);
}

const key = process.env.ELEVENLABS_API_KEY;
if (!key) fail('ELEVENLABS_API_KEY is not set');

for (let take = 1; take <= takes; take++) {
  const res = await fetch('https://api.elevenlabs.io/v1/text-to-dialogue', {
    method: 'POST',
    headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model_id: 'eleven_v4',
      language_code: 'th',
      inputs: [{ text, voice_id: voiceId }],
    }),
  });
  if (!res.ok) fail(`ElevenLabs answered ${res.status}: ${(await res.text()).slice(0, 400)}`);
  const out = takes === 1 ? opt.out : opt.out.replace(/(\.[^.\\/]+)?$/, `-${take}$1`);
  await writeFile(out, Buffer.from(await res.arrayBuffer()));
  console.log(`Saved:      ${out}`);
}
