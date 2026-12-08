#!/usr/bin/env python3
"""Publish a queued channel post to Instagram through Meta's official API
("Instagram API with Instagram Login", graph.instagram.com). Stdlib only.

Video posts go out as Reels, photo posts as feed images; text posts are skipped.
Instagram downloads the media itself, so it must be reachable at a public URL:
MEDIA_BASE_URL + the post's path under channel/ (the site deploys this repo).

Env: IG_ACCESS_TOKEN, IG_USER_ID          (skips quietly if either is missing)
     MEDIA_BASE_URL  default https://mywebbot.ir/channel/
     POST_ID         publish this id; default = the last entry of published.json
                     that has no instagram_media_id yet
     DRY_RUN=1       print what would be sent, send nothing
Records instagram_media_id / instagram_permalink in published.json.
"""
import json, os, re, sys, time, html, urllib.request, urllib.parse, urllib.error
HERE = os.path.dirname(os.path.abspath(__file__))
P = lambda *a: os.path.join(HERE, *a)
API = 'https://graph.instagram.com'


def api(method, path, **params):
    params['access_token'] = os.environ['IG_ACCESS_TOKEN']
    data = urllib.parse.urlencode(params).encode()
    url = f'{API}/{path}'
    if method == 'GET':
        req = urllib.request.Request(f'{url}?{data.decode()}')
    else:
        req = urllib.request.Request(url, data=data, method=method)
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        body = e.read().decode(errors='replace')
        raise SystemExit(f'{method} {path} failed ({e.code}): {body}')


def caption_text(path):
    """Telegram HTML caption -> plain Instagram caption (links aren't clickable there)."""
    s = open(P(path), encoding='utf-8').read().strip()
    s = re.sub(r'<a\s+href="([^"]+)"[^>]*>(.*?)</a>', r'\2', s, flags=re.S)
    s = re.sub(r'<[^>]+>', '', s)
    return html.unescape(s)[:2200]


def check_public(url):
    try:
        req = urllib.request.Request(url, method='HEAD')
        with urllib.request.urlopen(req, timeout=60) as r:
            return r.status == 200
    except Exception as e:  # noqa: BLE001 - report and let caller decide
        print(f'media not reachable at {url}: {e}', file=sys.stderr)
        return False


def main():
    if not (os.environ.get('IG_ACCESS_TOKEN') and os.environ.get('IG_USER_ID')):
        print('IG_ACCESS_TOKEN / IG_USER_ID not set, skipping Instagram')
        return
    q = {p['id']: p for p in json.load(open(P('queue.json'), encoding='utf-8'))['posts']}
    done = json.load(open(P('published.json'), encoding='utf-8'))
    want = os.environ.get('POST_ID')
    if want:
        rec = next((d for d in done if d['id'] == want), None)
        if rec is None:
            rec = {'id': want, 'at': time.strftime('%Y-%m-%dT%H:%M:%SZ', time.gmtime())}
            done.append(rec)
    else:
        rec = done[-1] if done else None
        if rec is None or 'instagram_media_id' in rec:
            print('latest post is already on Instagram (or nothing published yet)')
            return
    post = q.get(rec['id'])
    if not post:
        raise SystemExit(f'{rec["id"]} is not in queue.json')
    if post['type'] not in ('video', 'photo'):
        print(f'{post["id"]} is a {post["type"]} post, Instagram needs media: skipping')
        return

    base = os.environ.get('MEDIA_BASE_URL', 'https://mywebbot.ir/channel/').rstrip('/') + '/'
    media_url = base + post['media']
    caption = caption_text(post['caption'])
    params = {'caption': caption}
    if post['type'] == 'video':
        params.update(media_type='REELS', video_url=media_url, share_to_feed='true')
        # thumb.jpg is a tiny 180x320 Telegram preview, too blurry for the profile grid,
        # so the Reel cover is a frame from the video instead.
        params['thumb_offset'] = str(post.get('ig_cover_ms', 1500))
    else:
        params['image_url'] = media_url
    print('instagram:', post['id'], media_url)
    if os.environ.get('DRY_RUN') == '1':
        print(json.dumps(params, ensure_ascii=False, indent=2))
        return
    if not check_public(media_url):
        raise SystemExit('media URL is not public; Instagram cannot fetch it')

    uid = os.environ['IG_USER_ID']
    container = api('POST', f'{uid}/media', **params)['id']
    print('container', container)
    for _ in range(30):  # Meta suggests polling about once a minute, up to 5 min; reels can take longer
        st = api('GET', container, fields='status_code,status')
        code = st.get('status_code')
        print('status', code)
        if code == 'FINISHED':
            break
        if code in ('ERROR', 'EXPIRED'):
            raise SystemExit(f'container failed: {st}')
        time.sleep(20)
    else:
        raise SystemExit('container did not finish in 10 minutes')
    media_id = api('POST', f'{uid}/media_publish', creation_id=container)['id']
    link = api('GET', media_id, fields='permalink').get('permalink')
    print('published', media_id, link)
    rec['instagram_media_id'] = media_id
    if link:
        rec['instagram_permalink'] = link
    json.dump(done, open(P('published.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    if 'GITHUB_STEP_SUMMARY' in os.environ:
        open(os.environ['GITHUB_STEP_SUMMARY'], 'a').write(f'Instagram: **{post["id"]}** → {link}\n')


if __name__ == '__main__':
    main()
