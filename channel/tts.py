#!/usr/bin/env python3
"""Free Persian voiceover with edge-tts (runs in GitHub Actions; the sandbox can't reach Microsoft).

For every channel/episodes/*/vo.txt (one spoken line per text line; '#' lines are settings):
    # voices: fa-IR-FaridNeural, fa-IR-DilaraNeural    (first = vo.wav, others = vo-<name>.wav samples)
    # rate: +0%
    # engine: elevenlabs     (needs ELEVENLABS_API_KEY; voices = ElevenLabs voice ids; # model: eleven_v3)
writes vo.wav (48 kHz mono, lines back to back) and vo.json {"voice", "D": [line durations], "hash"}.
Skips episodes whose vo.json hash already matches vo.txt. Write the brand as «مای وب بات».
"""
import asyncio, glob, hashlib, json, os, subprocess, tempfile, wave
import edge_tts

def wav_dur(p):
    w = wave.open(p); return w.getnframes() / w.getframerate()

def eleven(text, voice, model, mp3):
    import urllib.request
    req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{voice}?output_format=mp3_44100_128',
        data=json.dumps({'text': text, 'model_id': model}).encode(),
        headers={'xi-api-key': os.environ['ELEVENLABS_API_KEY'], 'Content-Type': 'application/json'})
    open(mp3, 'wb').write(urllib.request.urlopen(req, timeout=120).read())

async def line_wav(text, voice, rate, out, engine='edge', model='eleven_v3'):
    mp3 = out + '.mp3'
    if engine == 'elevenlabs': eleven(text, voice, model, mp3)
    else: await edge_tts.Communicate(text, voice, rate=rate).save(mp3)
    # trim leading/trailing silence so line durations are tight
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mp3, '-af',
                    'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse',
                    '-ac', '1', '-ar', '48000', out], check=True)

async def episode(d):
    src = open(f'{d}/vo.txt', encoding='utf-8').read()
    h = hashlib.sha1(src.encode()).hexdigest()
    meta = f'{d}/vo.json'
    if os.path.exists(meta) and json.load(open(meta)).get('hash') == h:
        return False
    opts = {k.strip(): v.strip() for k, v in (l[1:].split(':', 1) for l in src.splitlines() if l.startswith('#') and ':' in l)}
    voices = [v.strip() for v in opts.get('voices', 'fa-IR-FaridNeural').split(',')]
    rate = opts.get('rate', '+0%'); engine = opts.get('engine', 'edge'); model = opts.get('model', 'eleven_v3')
    lines = [l.strip() for l in src.splitlines() if l.strip() and not l.startswith('#')]
    for i, voice in enumerate(voices):
        with tempfile.TemporaryDirectory() as tmp:
            parts, D = [], []
            for k, text in enumerate(lines):
                p = f'{tmp}/{k}.wav'; await line_wav(text, voice, rate, p, engine, model); parts.append(p); D.append(round(wav_dur(p), 6))
            lst = f'{tmp}/list.txt'; open(lst, 'w').write(''.join(f"file '{p}'\n" for p in parts))
            out = f'{d}/vo.wav' if i == 0 else f'{d}/vo-{voice.split("-")[-1].replace("Neural", "").lower()[:12]}.wav'
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', out], check=True)
            if i == 0:
                json.dump({'engine': engine, 'voice': voice, 'rate': rate, 'D': D, 'hash': h}, open(meta, 'w'), indent=1)
            print(d, voice, 'D =', D)
    return True

async def main():
    here = os.path.dirname(os.path.abspath(__file__))
    for f in sorted(glob.glob(f'{here}/episodes/*/vo.txt') + glob.glob(f'{here}/voice-tests/*/vo.txt')):
        await episode(os.path.dirname(f))

asyncio.run(main())
