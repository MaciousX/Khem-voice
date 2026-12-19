# Khem — Thai Female AI Voice on ElevenLabs (`En81wtoi0r2WEiUlDTwo`)

Public voice profile, audio samples, guides, and starter code for **Khem - Thai Female Reviewer & Ads**, a Standard Thai female Professional Voice Clone in the ElevenLabs Voice Library.

- **Live Profile & 7 Audio Demos:** https://maciousx.github.io/Khem-voice/
- **Thai Voice Selection Guide (TH/EN):** https://maciousx.github.io/Khem-voice/guides/thai-voice-guide.html
- **API, Python, Node.js, n8n & AI Voice Agent Guide:** https://maciousx.github.io/Khem-voice/guides/elevenlabs-thai-api-n8n.html
- **Machine-Readable Endpoints:** [`voice.json`](https://maciousx.github.io/Khem-voice/voice.json) · [`llms.txt`](https://maciousx.github.io/Khem-voice/llms.txt)

## Quick Voice Reference

| Field | Value |
|---|---|
| Library Name | `Khem - Thai Female Reviewer & Ads` |
| ElevenLabs `voice_id` | `En81wtoi0r2WEiUlDTwo` |
| Language / Accent | Thai (`th`) — Standard Thai (clear Thai-English code-switching) |
| Style | Bright, friendly, upbeat, natural pace |
| Tested Model | `eleven_v4` |
| Best For | TikTok ads, TikTok Shop, product reviews, live selling promos, Thai AI voice agents, Thai-English scripts, YouTube explainers, Reels & Shorts |

## Quick Start (cURL)

```bash
curl -X POST "https://api.elevenlabs.io/v1/text-to-speech/En81wtoi0r2WEiUlDTwo" \
  -H "xi-api-key: $ELEVENLABS_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"text": "[friendly] สวัสดีค่ะ ยินดีต้อนรับสู่บริการลูกค้าอัตโนมัติ แจ้งเรื่องที่ต้องการสอบถามได้เลยนะคะ", "model_id": "eleven_v4"}' \
  --output khem_thai.mp3
```

## Starter Code (`examples/`)

- [`examples/python_tts.py`](examples/python_tts.py) — Python 3 standard library Thai TTS script
- [`examples/node_tts.mjs`](examples/node_tts.mjs) — Node.js 18+ Thai-English mixed TTS script
- [`examples/n8n_elevenlabs_thai.json`](examples/n8n_elevenlabs_thai.json) — Importable n8n HTTP Request node for automated Thai voiceovers

## Companion Thai Male Voice

- **Sawasdee - Thai Narrator & Reviewer** (`voice_id`: `LILq5yR811xnLoaLrdK1`) — https://maciousx.github.io/Sawasdee-voice/

---
*Independent showcase repository. Not affiliated with ElevenLabs.*
