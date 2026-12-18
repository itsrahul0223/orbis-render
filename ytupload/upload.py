import json,os,sys,urllib.request,urllib.parse
job=json.load(open('ytupload/job.json'))
ch=job['channel'].upper()
ALIAS={'MONEYMACHINE':'SCIENCETODAY','SCIENCETODAY':'PERSONAL'}; rt=os.environ['YT_REFRESH_'+ALIAS.get(ch,ch)]
d=urllib.parse.urlencode({'client_id':os.environ['YT_OAUTH_CLIENT_ID'],'client_secret':os.environ['YT_OAUTH_CLIENT_SECRET'],'refresh_token':rt,'grant_type':'refresh_token'}).encode()
tok=json.load(urllib.request.urlopen(urllib.request.Request('https://oauth2.googleapis.com/token',d)))['access_token']
H={'Authorization':'Bearer '+tok}
def api(url,body=None,method='GET',extra=None,raw=None):
    h=dict(H); h.update(extra or {})
    data=raw if raw is not None else (json.dumps(body).encode() if body is not None else None)
    if body is not None: h['Content-Type']='application/json; charset=UTF-8'
    r=urllib.request.Request(url,data,h,method=method)
    return urllib.request.urlopen(r)
me=json.load(api('https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true'))
print('CHANNEL',[i['snippet']['title'] for i in me.get('items',[])])
if job.get('mode')=='whoami': sys.exit()
if job.get('expect'):
    assert any(job['expect'].lower() in i['snippet']['title'].lower() for i in me['items']),'WRONG CHANNEL'
st={'privacyStatus':'private','selfDeclaredMadeForKids':False,'containsSyntheticMedia':job.get('ai',True)}
if job.get('publish_at'): st['publishAt']=job['publish_at']
meta={'snippet':{'title':job['title'],'description':job['description'],'categoryId':job.get('category','27')},'status':st}
f=b''.join(open(p,'rb').read() for p in job['parts']) if job.get('parts') else open(job['file'],'rb').read()
r=api('https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status',meta,'POST',{'X-Upload-Content-Type':'video/mp4'})
up=r.headers['Location']
v=json.load(api(up,method='PUT',extra={'Content-Type':'video/mp4'},raw=f))
print('VIDEO',v['id'])
if job.get('thumb'):
    api('https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId='+v['id'],method='POST',extra={'Content-Type':'image/jpeg'},raw=open(job['thumb'],'rb').read()); print('THUMB ok')
