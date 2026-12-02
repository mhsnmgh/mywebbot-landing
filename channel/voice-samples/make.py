#!/usr/bin/env python3
"""Synthesize request.txt with several free Persian TTS engines -> <engine>.mp3 here (run in GitHub Actions)."""
import os, subprocess, json, urllib.request, wave, traceback
D = os.path.dirname(os.path.abspath(__file__)); text = open(f'{D}/request.txt', encoding='utf-8').read().strip()
log = []
def mp3(src, name):
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', src, '-ac', '1', '-b:a', '96k', f'{D}/{name}.mp3'], check=True); log.append(f'ok {name}')

# 1) Piper (open source, runs offline)
from piper import PiperVoice
for v in ['amir', 'gyro', 'ganji', 'ganji_adabi', 'reza_ibrahim', 'gamma']:
    try:
        base = f'https://huggingface.co/rhasspy/piper-voices/resolve/main/fa/fa_IR/{v}/medium/fa_IR-{v}-medium.onnx'
        for ext in ['', '.json']: urllib.request.urlretrieve(base + ext, f'/tmp/{v}.onnx{ext}')
        voice = PiperVoice.load(f'/tmp/{v}.onnx')
        with wave.open(f'/tmp/{v}.wav', 'wb') as w: voice.synthesize_wav(text, w)
        mp3(f'/tmp/{v}.wav', f'piper-{v}')
    except Exception as e: log.append(f'fail piper-{v}: {e!r}'[:300])

# 2) Meta MMS-TTS (Persian)
try:
    import torch, scipy.io.wavfile
    from transformers import VitsModel, AutoTokenizer
    m = VitsModel.from_pretrained('facebook/mms-tts-fas'); tok = AutoTokenizer.from_pretrained('facebook/mms-tts-fas')
    with torch.no_grad(): out = m(**tok(text, return_tensors='pt')).waveform[0].numpy()
    scipy.io.wavfile.write('/tmp/mms.wav', m.config.sampling_rate, out); mp3('/tmp/mms.wav', 'meta-mms')
except Exception as e: log.append(f'fail meta-mms: {e!r}'[:300])

# 3) Microsoft Edge voices, for reference
import asyncio, edge_tts
for v in ['fa-IR-FaridNeural', 'fa-IR-DilaraNeural']:
    try:
        asyncio.run(edge_tts.Communicate(text, v).save(f'/tmp/{v}.mp3')); mp3(f'/tmp/{v}.mp3', 'edge-' + v.split('-')[2].replace('Neural', '').lower())
    except Exception as e: log.append(f'fail {v}: {e!r}'[:300])
open(f'{D}/log.txt', 'w').write('\n'.join(log) + '\n'); print('\n'.join(log))
