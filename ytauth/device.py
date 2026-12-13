import os, json, time, base64, subprocess, urllib.request, urllib.parse, sys
cid=os.environ['YT_OAUTH_CLIENT_ID']; sec=os.environ['YT_OAUTH_CLIENT_SECRET']
channel=open('ytauth/channel.txt').read().strip()
mode=open('ytauth/mode.txt').read().strip()
def post(url, data):
    r=urllib.request.Request(url, data=urllib.parse.urlencode(data).encode())
    try: return json.load(urllib.request.urlopen(r, timeout=30))
    except urllib.error.HTTPError as e: return json.load(e)
def enc(s):
    p=subprocess.run(['openssl','pkeyutl','-encrypt','-pubin','-inkey','ytauth/pub.pem','-pkeyopt','rsa_padding_mode:oaep','-pkeyopt','rsa_oaep_md:sha256'],input=s.encode(),capture_output=True)
    return base64.b64encode(p.stdout).decode()
if mode=='start':
    d=post('https://oauth2.googleapis.com/device/code', {'client_id':cid,'scope':'https://www.googleapis.com/auth/youtube'})
    print('CHANNEL', channel); print('OPEN', d.get('verification_url')); print('CODE', d.get('user_code')); print('DEVENC', enc(d.get('device_code','')))
    sys.exit(0)
dc=open('ytauth/device_code.txt').read().strip()
end=time.time()+840
while time.time()<end:
    t=post('https://oauth2.googleapis.com/token', {'client_id':cid,'client_secret':sec,'device_code':dc,'grant_type':'urn:ietf:params:oauth:grant-type:device_code'})
    if 'refresh_token' in t:
        print('ENC', channel, enc(t['refresh_token'])); print('DONE'); sys.exit(0)
    if t.get('error') not in ('authorization_pending','slow_down'):
        print('ERR', t.get('error')); sys.exit(1)
    time.sleep(6)
print('TIMEOUT'); sys.exit(1)
