"""Refresh all listed journals atomically using only the Python standard library."""
import datetime, json, os, re, sys, time, urllib.request, urllib.parse, urllib.error
from pathlib import Path

OUT = Path("citations.json")

def journals():
    src = Path("content.js").read_text(encoding="utf8").strip().rstrip(";")
    records = json.loads(src.split("=",1)[1])["publications"]["Journals"]
    ids = []
    for paper in records:
        match = re.search(r"10\.\d{4,9}/[^?#\s]+", paper["url"].lower())
        if not match:
            raise ValueError("Journal entry missing DOI")
        ids.append(match[0])
    if not ids or len(ids)!=len(set(ids)):
        raise ValueError("Empty or duplicate DOI list")
    return ids

def lookup(ids):
    args = dict(filter="doi:"+"|".join(ids),select="id,doi,cited_by_count,counts_by_year",per_page=100)
    if os.getenv("OPENALEX_API_KEY"):
        args["api_key"]=os.environ["OPENALEX_API_KEY"]
    url = "https://api.openalex.org/works?" + urllib.parse.urlencode(args)
    for delay in (0,5,20):
        time.sleep(delay)
        try:
            with urllib.request.urlopen(url,timeout=35) as response:
                return json.load(response)["results"]
        except urllib.error.HTTPError as exc:
            if exc.code in (400,401,403,429):
                raise RuntimeError("OpenAlex HTTP "+str(exc.code)+" — check quota or secret") from None
        except (OSError,ValueError):
            pass
    raise RuntimeError("OpenAlex unavailable")

def refresh(fetch=lookup):
    ids = journals()
    today = datetime.datetime.now(datetime.timezone.utc).date()
    stats = {}
    work_ids = {}
    for offset in range(0,len(ids),50):
        batch = ids[offset:offset+50]
        for w in fetch(batch):
            doi=w["doi"].lower().split("doi.org/")[-1]
            n=w["cited_by_count"]
            if doi not in batch or doi in stats or type(n)!=int or n<0:
                raise ValueError("Unexpected DOI or count")
            years={}
            for item in w["counts_by_year"]:
                y,c=item["year"],item["cited_by_count"]
                if type(y)!=int or not 1900<=y<=today.year+1 or y in years or type(c)!=int or c<0:
                    raise ValueError("Invalid yearly count")
                years[y]=c
            if n and not years or sum(years.values())>n:
                raise ValueError("Inconsistent citation history")
            stats[doi]=[n,years]
            work_id = str(w.get("id","")).split("/")[-1]
            if re.fullmatch(r"W[0-9]+", work_id):
                work_ids[doi] = work_id
    if set(stats)!=set(ids) or not any(n for n,_ in stats.values()):
        raise ValueError("Incomplete OpenAlex result")
    tmp=OUT.with_suffix(".tmp")
    tmp.write_text(json.dumps(dict(date=today.isoformat(),workIds=work_ids,stats={i:stats[i] for i in ids}),indent=2)+"\n")
    tmp.replace(OUT)
    print("Updated",len(stats),"journal articles")

if __name__=="__main__":
    try:
        refresh()
    except Exception as exc:
        print("Previous snapshot preserved.",str(exc) if type(exc) in (ValueError, RuntimeError) else type(exc).__name__,file=sys.stderr)
        sys.exit(1)
