#!/usr/bin/env python3
"""Publish the next queued post to the Telegram channel (and optionally a Bale channel).

Env: TELEGRAM_BOT_TOKEN, TELEGRAM_CHANNEL (e.g. @mywebbotchannel)
     optional BALE_BOT_TOKEN, BALE_CHANNEL  -> also posts to Bale (Telegram-compatible API)
     DRY_RUN=1 -> print what would be sent, send nothing
     POST_ID=<id> -> publish this post instead of the next one
Run from anywhere; paths are relative to this file. Stdlib only.
"""
import json, os, sys, uuid, urllib.request, urllib.error, datetime, mimetypes
HERE = os.path.dirname(os.path.abspath(__file__))
P = lambda *a: os.path.join(HERE, *a)

def call(base, method, fields, files):
    boundary = uuid.uuid4().hex
    body = bytearray()
    for k, v in fields.items():
        body += f'--{boundary}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n'.encode() + str(v).encode() + b'\r\n'
    for k, path in files.items():
        ct = mimetypes.guess_type(path)[0] or 'application/octet-stream'
        body += (f'--{boundary}\r\nContent-Disposition: form-data; name="{k}"; filename="{os.path.basename(path)}"\r\n'
                 f'Content-Type: {ct}\r\n\r\n').encode() + open(path, 'rb').read() + b'\r\n'
    body += f'--{boundary}--\r\n'.encode()
    req = urllib.request.Request(f'{base}/{method}', data=bytes(body),
                                 headers={'Content-Type': f'multipart/form-data; boundary={boundary}'})
    try:
        with urllib.request.urlopen(req, timeout=180) as r:
            res = json.load(r)
    except urllib.error.HTTPError as e:
        res = json.loads(e.read() or b'{}')
    if not res.get('ok'):
        raise SystemExit(f'{method} failed: {res.get("description", res)}')
    return res['result']

def send(base, chat, post, buttons):
    caption = open(P(post['caption']), encoding='utf-8').read().strip()
    fields = {'chat_id': chat, 'parse_mode': 'HTML'}
    if buttons:
        fields['reply_markup'] = json.dumps({'inline_keyboard': buttons}, ensure_ascii=False)
    t = post['type']
    if t == 'text':
        fields.update(text=caption, disable_web_page_preview='false')
        return call(base, 'sendMessage', fields, {})
    if len(caption) > 1024:
        raise SystemExit(f'caption of {post["id"]} is {len(caption)} chars; media captions max 1024')
    fields['caption'] = caption
    if t == 'photo':
        return call(base, 'sendPhoto', fields, {'photo': P(post['media'])})
    if t == 'video':
        fields.update(supports_streaming='true', width=1080, height=1920)
        files = {'video': P(post['media'])}
        if post.get('thumb'):
            files['thumbnail'] = P(post['thumb'])
        return call(base, 'sendVideo', fields, files)
    raise SystemExit(f'unknown type {t}')

def main():
    q = json.load(open(P('queue.json'), encoding='utf-8'))
    done = json.load(open(P('published.json'), encoding='utf-8'))
    done_ids = {d['id'] for d in done}
    want = os.environ.get('POST_ID')
    if os.environ.get('GITHUB_EVENT_NAME') == 'schedule' and done:
        # several cron slots act as retries (GitHub sometimes drops scheduled runs);
        # only the first one that actually runs each evening publishes
        import datetime as dt
        teh = dt.timezone(dt.timedelta(hours=3, minutes=30))
        now = dt.datetime.now(teh)
        slot = now.replace(hour=18, minute=30, second=0, microsecond=0)
        last = dt.datetime.fromisoformat(done[-1]['at'].replace('Z', '+00:00'))
        if last >= slot:
            print("already published in this evening's slot, skipping")
            return
    todo = [p for p in q['posts'] if (p['id'] == want if want else p['id'] not in done_ids)]
    if not todo:
        print('queue is empty, nothing to publish')
        return
    post = todo[0]
    print('publishing', post['id'])
    if os.environ.get('DRY_RUN') == '1':
        print(open(P(post['caption']), encoding='utf-8').read())
        return
    rec = {'id': post['id'], 'at': datetime.datetime.utcnow().strftime('%Y-%m-%dT%H:%M:%SZ')}
    tg = send(f'https://api.telegram.org/bot{os.environ["TELEGRAM_BOT_TOKEN"]}', os.environ['TELEGRAM_CHANNEL'], post, q.get('buttons'))
    rec['telegram_message_id'] = tg['message_id']
    print('telegram ok, message', tg['message_id'])
    if post.get('pin'):
        try:
            call(f'https://api.telegram.org/bot{os.environ["TELEGRAM_BOT_TOKEN"]}', 'pinChatMessage',
                 {'chat_id': os.environ['TELEGRAM_CHANNEL'], 'message_id': tg['message_id'], 'disable_notification': 'true'}, {})
            print('pinned')
        except SystemExit as e:  # bot may lack the pin right; the post itself is out
            print('pin failed:', e, file=sys.stderr)
    if os.environ.get('BALE_BOT_TOKEN') and os.environ.get('BALE_CHANNEL'):
        try:
            bl = send(f'https://tapi.bale.ai/bot{os.environ["BALE_BOT_TOKEN"]}', os.environ['BALE_CHANNEL'], post, q.get('buttons'))
            rec['bale_message_id'] = bl.get('message_id')
            print('bale ok')
        except SystemExit as e:  # Bale failing must not block Telegram bookkeeping
            print('bale failed:', e, file=sys.stderr)
    done.append(rec)
    json.dump(done, open(P('published.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    left = len([p for p in q['posts'] if p['id'] not in done_ids | {post['id']}])
    print(f'{left} post(s) left in the queue')
    if 'GITHUB_STEP_SUMMARY' in os.environ:
        open(os.environ['GITHUB_STEP_SUMMARY'], 'a').write(f'Published **{post["id"]}**. {left} post(s) left in the queue.\n')

if __name__ == '__main__':
    main()
