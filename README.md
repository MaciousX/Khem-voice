# Khem — Thai Female AI Voice on ElevenLabs (`En81wtoi0r2WEiUlDTwo`)

Public voice profile, audio samples, guides, and starter code for **Khem - Thai Female Reviewer & Ads**, a Standard Thai female Professional Voice Clone in the ElevenLabs Voice Library.

- **Live Profile & 7 Audio Demos:** https://maciousx.github.io/Khem-voice/
- **Thai Voice Selection Guide (TH/EN):** https://maciousx.github.io/Khem-voice/guides/thai-voice-guide.html
- **วิธีทำคลิป AI เสียงไทยครั้งแรก (มือใหม่):** https://maciousx.github.io/Khem-voice/guides/ai-video-thai-voice-beginner.html
- **เสียง AI ผู้หญิงไทย สำหรับโฆษณา TikTok:** https://maciousx.github.io/Khem-voice/guides/thai-female-voice-tiktok-ads.html
- **AI ตอบลูกค้าภาษาไทย (Thai customer-service agent):** https://maciousx.github.io/Khem-voice/guides/ai-customer-service-thai-voice.html
- **API, Python, Node.js, n8n & AI Voice Agent Guide:** https://maciousx.github.io/Khem-voice/guides/elevenlabs-thai-api-n8n.html
- **Thai voiceover skill for AI agents:** https://maciousx.github.io/Khem-voice/guides/thai-voiceover-agent-skill.html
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
curl -X POST "https://api.elevenlabs.io/v1/text-to-dialogue" \
  -H "xi-api-key: $ELEVENLABS_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"model_id": "eleven_v4", "inputs": [{"voice_id": "En81wtoi0r2WEiUlDTwo", "text": "[friendly] สวัสดีค่ะ ยินดีต้อนรับสู่บริการลูกค้าอัตโนมัติ แจ้งเรื่องที่ต้องการสอบถามได้เลยนะคะ"}]}' \
  --output khem_thai.mp3
```

## Thai voiceover skill for AI agents

[`skills/thai-voiceover`](skills/thai-voiceover/SKILL.md) teaches an AI agent to write, check and generate Thai voiceovers. Checking a script is free, and it asks before spending ElevenLabs credits.

Claude Code 2.1.275 or later:

```
/plugin install thai-voiceover --marketplace MaciousX/Khem-voice
```

Other agents that read `SKILL.md`:

```
npx skills add MaciousX/Khem-voice
```

## Starter Code (`examples/`)

- [`examples/python_tts.py`](examples/python_tts.py) — Python 3 standard library Thai TTS script
- [`examples/node_tts.mjs`](examples/node_tts.mjs) — Node.js 18+ Thai-English mixed TTS script
- [`examples/n8n_elevenlabs_thai.json`](examples/n8n_elevenlabs_thai.json) — Importable n8n HTTP Request node for automated Thai voiceovers

## Companion Thai Male Voice

- **Sawasdee - Thai Narrator & Reviewer** (`voice_id`: `LILq5yR811xnLoaLrdK1`) — https://maciousx.github.io/Sawasdee-voice/

---
*Made by the team behind the Khem and Sawasdee voices. Not affiliated with ElevenLabs.*
