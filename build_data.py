# Builds data.js from people.json + public news RSS + published flight points (older than DELAY hours).
import json,urllib.request,urllib.parse,xml.etree.ElementTree as ET,time,os,email.utils
DELAY=5
people=json.load(open('people.json'))
now=time.time()
hist={}
if os.path.exists('history.json'): hist=json.load(open('history.json'))
def poll():
    for p in people:
        for a in p['aircraft']:
            try:
                d=json.load(urllib.request.urlopen(urllib.request.Request('https://api.adsb.lol/v2/hex/'+a['hex'],headers={'User-Agent':'billionaire-map/0.1'}),timeout=20))
            except Exception: continue
            for ac in d.get('ac',[]):
                if 'lat' in ac and 'lon' in ac:
                    hist.setdefault(a['hex'],[]).append([int(now),round(ac['lat'],2),round(ac['lon'],2)])
def news(q):
    u='https://news.google.com/rss/search?q='+urllib.parse.quote(q)+'&hl=en&gl=US&ceid=US:en'
    try:
        root=ET.fromstring(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=25).read())
    except Exception: return []
    out=[]
    for it in root.iter('item'):
        link=it.findtext('link') or ''
        if not link.startswith('https://'): continue
        src=it.find('source')
        out.append({'t':(it.findtext('title') or '')[:160],'u':link,'s':(src.text if src is not None else 'Google News'),'d':(it.findtext('pubDate') or '')[:16]})
        if len(out)>=4: break
    return out
if os.environ.get('POLL')=='1': poll()
cut=now-DELAY*3600
res=[]
for p in people:
    tr=[]
    for a in p['aircraft']:
        pts=[x for x in hist.get(a['hex'],[]) if x[0]<=cut]
        if pts: tr.append({'reg':a['reg'],'pts':[[x[1],x[2]] for x in pts[-200:]]})
    res.append({'id':p['id'],'n':{k:p[k] for k in ['ar','en','fr','es','hi']},'r':p['r'],'c':p['c'],'hq':p['hq'],'hqn':p['hqn'],
      'aircraft':[{'reg':a['reg'],'type':a['type'],'src':a['src']} for a in p['aircraft']],'tracks':tr,'news':news(p['q'])})
json.dump(hist,open('history.json','w'))
ui=open('ui.part').read()
open('data.js','w').write('window.DATA={delayHours:%d,generated:%d,people:%s,%s};'%(DELAY,int(now),json.dumps(res,ensure_ascii=False),ui))
print('people',len(res),'news',sum(len(r['news']) for r in res),'tracks',sum(len(r['tracks']) for r in res))
