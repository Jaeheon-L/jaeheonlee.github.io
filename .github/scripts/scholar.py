"""Read a public Scholar profile via SerpApi. Never log request URLs or responses."""
import datetime, difflib, html, json, os, re, sys, unicodedata
from pathlib import Path
from urllib.parse import parse_qs, urlencode, urlsplit
from urllib.request import urlopen

OUT = Path('citations.json')
DATA = json.loads(Path('content.js').read_text().split('=',1)[1].strip().rstrip(';'))
USER = parse_qs(urlsplit(DATA['links'][0]).query)['user'][0]

def normalize(s):
    return ''.join(ch for ch in unicodedata.normalize('NFKD',html.unescape(s)).casefold() if ch.isalnum())

def number(n):
    if type(n) is not int or n < 0:
        raise ValueError('Invalid metric')
    return n

def snapshot(payload, previous):
    today = datetime.datetime.now(datetime.timezone.utc).date()
    if payload['search_parameters']['author_id'] != USER:
        raise ValueError('Wrong profile')
    by = payload['cited_by']
    metrics = {k:number(v['all']) for row in by['table'] for k,v in row.items()
               if k in ('citations','h_index','i10_index')}
    years = {str(number(row['year'])):number(row['citations']) for row in by['graph']}
    if (len(metrics)!=3 or not metrics['citations'] or not years or
        len(years)!=len(by['graph']) or not all(1900<=int(y)<=today.year+1 for y in years)
        or max(years.values())>metrics['citations'] or not sum(years.values())):
        raise ValueError('Missing profile data')
    articles = {a['citation_id']:a for a in payload['articles'] if a.get('citation_id','').startswith(USER+':')}
    old = previous.get('scholar',{}).get('ids',{})
    stats, ids, cites = {}, {}, {}
    for paper in DATA['publications']['Journals']:
        doi = re.search(r'10\.\d+/[^?#\s]+',paper['url']).group().lower()
        title = normalize(re.split(r'\(\d{4}\)\. ',paper['text'],1)[1].split('. ',1)[0])
        key = old.get(doi)
        if key not in articles:
            scores = sorted(((difflib.SequenceMatcher(None,title,normalize(a['title']),autojunk=False).ratio(),k)
                             for k,a in articles.items()),reverse=True)
            if not scores or scores[0][0]<0.91 or (len(scores)>1 and scores[0][0]-scores[1][0]<0.05):
                print('::warning::No unique Scholar title match for',doi)
                if doi in old: raise ValueError('Lost match')
                continue
            key = scores[0][1]
        if key in ids.values(): raise ValueError('Duplicate match')
        ids[doi] = key
        item = articles[key]['cited_by'] or {}
        count = number(item['value'] if item.get('value') is not None else 0)
        if count>metrics['citations']: raise ValueError('Invalid count')
        stats[doi] = [count,{}]
        target = parse_qs(urlsplit(item.get('link') or '').query).get('cites',[''])[0]
        if re.fullmatch(r'\d+(,\d+)*',target): cites[doi]=target
        print(doi,count)
    if len(ids)<0.8*len(DATA['publications']['Journals']) or not any(x[0] for x in stats.values()):
        raise ValueError('Incomplete list')
    return dict(date=today.isoformat(),stats=stats,scholar=dict(metrics,years=years,ids=ids,cites=cites))

def run():
    token = os.environ.get('SERPAPI_KEY','').strip()
    if not token:
        print('::error::SERPAPI_KEY is missing')
        return 1
    params = dict(engine='google_scholar_author',author_id=USER,hl='en',num=100,api_key=token)
    with urlopen('https://serpapi.com/search.json?'+urlencode(params),timeout=60) as response:
        payload = json.load(response)
    result = snapshot(payload,json.loads(OUT.read_text()))
    tmp=OUT.with_suffix('.tmp')
    tmp.write_text(json.dumps(result,indent=2)+'\n')
    tmp.replace(OUT)
    print('Verified Scholar profile and',len(result['stats']),'journal matches')
    return 0

if __name__=='__main__':
    try: sys.exit(run())
    except Exception as exc:
        print('::error::Scholar refresh failed. Previous snapshot preserved.',type(exc).__name__,getattr(exc,'code',''))
        sys.exit(1)
