import json,os,sys,urllib.request,urllib.parse
if json.load(open('ytupload/job.json')).get('mode')=='listfull':
    d=urllib.parse.urlencode({'client_id':os.environ['YT_OAUTH_CLIENT_ID'],'client_secret':os.environ['YT_OAUTH_CLIENT_SECRET'],'refresh_token':os.environ['YT_REFRESH_LUMINA'],'grant_type':'refresh_token'}).encode()
    t=json.load(urllib.request.urlopen(urllib.request.Request('https://oauth2.googleapis.com/token',d)))['access_token']
    g=lambda u: json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'Authorization':'Bearer '+t})))
    c=g('https://www.googleapis.com/youtube/v3/channels?part=snippet,contentDetails&mine=true')['items'][0]
    print('CH',c['snippet']['title'])
    pl=c['contentDetails']['relatedPlaylists']['uploads']; tok=''; n=0
    while True:
        r=g('https://www.googleapis.com/youtube/v3/playlistItems?part=snippet,status&maxResults=50&playlistId='+pl+(('&pageToken='+tok) if tok else ''))
        for i in r['items']:
            n+=1; print('V',i['snippet']['resourceId']['videoId'],i['status'].get('privacyStatus'),i['snippet']['publishedAt'][:10],i['snippet']['title'][:90])
        tok=r.get('nextPageToken','')
        if not tok: break
    print('TOTAL',n); sys.exit()
import json,os,sys,urllib.request,urllib.parse
if json.load(open('ytupload/job.json')).get('mode')=='listall':
    import os,json,urllib.request,urllib.parse
    for nm,sec in [('LUMINA','LUMINA'),('ORBIS','ORBIS'),('FUNNYSIDEUP','FUNNYSIDEUP'),('SCIENCETODAY(personal)','PERSONAL'),('MONEYMACHINE','SCIENCETODAY')]:
        try:
            d=urllib.parse.urlencode({'client_id':os.environ['YT_OAUTH_CLIENT_ID'],'client_secret':os.environ['YT_OAUTH_CLIENT_SECRET'],'refresh_token':os.environ['YT_REFRESH_'+sec],'grant_type':'refresh_token'}).encode()
            t=json.load(urllib.request.urlopen(urllib.request.Request('https://oauth2.googleapis.com/token',d)))['access_token']
            g=lambda u: json.load(urllib.request.urlopen(urllib.request.Request(u,headers={'Authorization':'Bearer '+t})))
            c=g('https://www.googleapis.com/youtube/v3/channels?part=snippet,contentDetails&mine=true')['items'][0]
            pl=c['contentDetails']['relatedPlaylists']['uploads']
            ids=[i['contentDetails']['videoId'] for i in g('https://www.googleapis.com/youtube/v3/playlistItems?part=contentDetails&maxResults=12&playlistId='+pl)['items']]
            print('CH',nm,c['snippet']['title'])
            for v in g('https://www.googleapis.com/youtube/v3/videos?part=snippet,status,contentDetails&id='+','.join(ids))['items']:
                print('  V',v['id'],v['status']['privacyStatus'],v['status'].get('publishAt','-'),v['snippet']['publishedAt'][:10],v['contentDetails']['duration'],v['snippet']['title'][:60])
        except Exception as e: print('CH',nm,'ERR',repr(e)[:150])
    sys.exit()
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
if job.get('mode')=='delete':
    api('https://www.googleapis.com/youtube/v3/videos?id='+job['video_id'],method='DELETE'); print('DELETED',job['video_id']); sys.exit()
st={'privacyStatus':'private','selfDeclaredMadeForKids':False,'containsSyntheticMedia':job.get('ai',True)}
if job.get('publish_at'): st['publishAt']=job['publish_at']
meta={'snippet':{'title':job['title'],'description':job['description'],'categoryId':job.get('category','27'),**({'tags':job['tags']} if job.get('tags') else {})},'status':st}
f=open(job['file'],'rb').read()
r=api('https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status',meta,'POST',{'X-Upload-Content-Type':'video/mp4'})
up=r.headers['Location']
v=json.load(api(up,method='PUT',extra={'Content-Type':'video/mp4'},raw=f))
print('VIDEO',v['id'])
if job.get('thumb'):
    api('https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId='+v['id'],method='POST',extra={'Content-Type':'image/png'},raw=open(job['thumb'],'rb').read()); print('THUMB ok')
