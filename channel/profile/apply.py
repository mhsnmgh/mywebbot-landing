#!/usr/bin/env python3
"""Apply the channel profile: description and photo (bot needs 'Change channel info').
Env: TELEGRAM_BOT_TOKEN, TELEGRAM_CHANNEL. Reuses publish.call()."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from publish import call, P
base = f'https://api.telegram.org/bot{os.environ["TELEGRAM_BOT_TOKEN"]}'
chat = os.environ['TELEGRAM_CHANNEL']
desc = open(P('profile/description.txt'), encoding='utf-8').read().strip()
for method, fields, files in [('setChatDescription', {'chat_id': chat, 'description': desc}, {}),
                              ('setChatPhoto', {'chat_id': chat}, {'photo': P('profile/avatar.jpg')})]:
    try:
        call(base, method, fields, files); print(method, 'ok')
    except SystemExit as e:
        # "not modified" is fine; anything else is reported but doesn't stop the rest
        print(method, '->', e)
