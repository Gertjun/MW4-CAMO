import csv, io, json, re, subprocess, urllib.request, collections
from html.parser import HTMLParser

URL = "https://mw4camotracker.com/data/mw4-camo-requirements/data.csv"
catalog = json.loads(subprocess.check_output(["node","--input-type=module","-e", "import {WEAPONS,camosOf,PRESTIGE_CAMOS,MASTERY_CAMOS} from './js/catalog.js'; console.log(JSON.stringify({weapons:WEAPONS.map(w=>({name:w.name,id:w.id,camos:camosOf(w)})),prestige:PRESTIGE_CAMOS,mastery:MASTERY_CAMOS}));"],text=True))
def norm(x): return re.sub(r'[^a-z0-9]+','',str(x).lower())
def blank(x): return not x or x.strip().lower() in {'—','-','n/a','unknown','not published','null','not published officially'}
def signature(s):
    s=s.lower()
    patterns=[
      ('level',r'(?:weapon level|wapenlevel)\s*(\d+)'),
    ]
    for kind,p in patterns:
        m=re.search(p,s)
        if m:return (kind,int(m.group(1)))
    aliases=[('headshot',r'headshot'),('hipfire',r'hip[ -]?fire'),('ads',r'\bads\b|aiming down sights'),('mounted',r'mounted'),('behind',r'from behind|van achteren'),('prone',r'prone|liggend'),('longshot',r'long[ -]?shot'),('pointblank',r'point[ -]?blank'),('double',r'double kill'),('reload',r'without reloading|zonder herladen'),('death',r'without dying|zonder te sterven'),('damage',r'without taking damage|without damage|zonder schade'),('singlematch',r'single match|one match|één (?:dmz-)?potje'),('jump',r'while jumping|tijdens het springen'),('oneshot',r'one[ -]?shot'),('suppressor',r'suppressor|silencer|demper'),('akimbo',r'akimbo'),('quickscope',r'quickscope'),('focus',r'focus'),('directhit',r'direct hit|voltreffer'),('moving',r'while moving|in beweging'),('crouch',r'crouch|gehurkt'),('trigger',r'without releasing the trigger|zonder de trekker los te laten'),('seconds',r'within .*seconds|binnen .*seconden')]
    kinds=tuple(sorted(k for k,p in aliases if re.search(p,s)))
    nums=tuple(int(n.replace(',','').replace('.','')) for n in re.findall(r'\d+(?:[,.]\d{3})*',s))
    return (kinds,nums) if kinds and nums else None
report={'source':URL,'catalog_weapons':len(catalog['weapons']),'rows':[],'unmatched_source_rows':[],'source_errors':[]}
try:
    req=urllib.request.Request(URL,headers={'User-Agent':'MW4-CAMO one-time catalogue audit'})
    with urllib.request.urlopen(req,timeout=45) as res: raw=res.read(5_000_001)
    if len(raw)>5_000_000: raise ValueError('CSV too large')
    stream=io.StringIO(raw.decode('utf-8-sig'))
    while True:
        pos=stream.tell()
        line=stream.readline()
        if not line: raise ValueError('CSV has no header')
        if line.strip() and not line.lstrip().startswith('#'):
            stream.seek(pos)
            break
    reader=csv.DictReader(stream)
    headers=reader.fieldnames or []
    print('CSV headers:',headers)
    def col(*names):
        return next((h for h in headers if norm(h) in names),None)
    weapon=col('weapon','weaponname');tier=col('tier','camotier','camo','tiername')
    mp=col('mprequirement','mpchallenge','mp','multiplayerrequirement','multiplayerchallenge')
    dmz=col('dmzrequirement','dmzchallenge','dmz')
    evidence=col('evidence','evidencelabel','status','confidence')
    if not all([weapon,tier,mp,dmz]): raise ValueError('Unrecognized CSV schema: '+str(headers))
    ref={}
    for row in reader:
        key=(norm(row[weapon]),norm(row[tier]))
        if key in ref: raise ValueError('Duplicate source key: '+str(key))
        ref[key]=row
    print('Reference rows:',len(ref))
    used=set()
    for w in catalog['weapons']:
        for c in w['camos']:
            id=c['id']
            t='military'+id[3:] if id.startswith('mil') else 'special'+id[2:] if id.startswith('sp') else norm(c['name'])
            k=(norm(w['name']),t)
            row=ref.get(k)
            if row: used.add(k)
            for mode,column in [('mp',mp),('dmz',dmz)]:
                if mode=='dmz' and id.startswith('mil'):continue
                local=c.get(mode); external=row.get(column) if row else None
                if blank(external):status='no-reference'
                elif blank(local):status='missing-local'
                elif signature(local) is not None and signature(local)==signature(external):status='candidate-match'
                elif signature(local) is not None and signature(external) is not None:status='candidate-difference'
                else:status='manual-review'
                report['rows'].append(dict(weapon=w['name'],camo=c['name'],id=id,mode=mode,local=local,reference=external,evidence=row.get(evidence) if row and evidence else None,status=status))
    report['unmatched_source_rows']=[list(k) for k in ref if k not in used]
except Exception as exc:
    report['source_errors'].append(str(exc))
report['summary']=dict(collections.Counter(r['status'] for r in report['rows']))
report['limitations']=['Candidate matches compare recognized challenge types and numeric values, not complete semantics.','Special names and unlock levels, Warzone, prestige and account mastery require additional verification.','Community reference data is not authoritative.']
print(json.dumps(report['summary'],ensure_ascii=False))
for row in report['rows']:
    if row['status'] in ['candidate-difference','missing-local','manual-review']:print(json.dumps(row,ensure_ascii=False))
for error in report['source_errors']:print('SOURCE ERROR:',error)
with open('camo-audit-result.json','w') as f:json.dump(report,f,ensure_ascii=False,indent=2)
if report['source_errors'] or not report['rows'] or not any(r['reference'] and r['status']!='no-reference' for r in report['rows']):raise SystemExit(1)


# Independent secondary comparison of weapon levels and special names/levels.
class VisibleText(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts=[]
        self.hidden=0
    def handle_starttag(self,tag,attrs):
        if tag in ('script','style'): self.hidden+=1
        if tag in ('h1','h2','h3','h4','p','li','div','section','br'): self.parts.append('\n')
    def handle_endtag(self,tag):
        if tag in ('script','style'): self.hidden=max(0,self.hidden-1)
        if tag in ('h1','h2','h3','h4','p','li','div','section'): self.parts.append('\n')
    def handle_data(self,data):
        if not self.hidden:self.parts.append(data)
def secondary():
    url='https://squadup-hq.com/camos.html'
    req=urllib.request.Request(url,headers={'User-Agent':'MW4-CAMO one-time catalogue audit'})
    with urllib.request.urlopen(req,timeout=45) as res: raw=res.read(5_000_001)
    if len(raw)>5_000_000:raise ValueError('HTML too large')
    parser=VisibleText()
    parser.feed(raw.decode('utf-8'))
    body=' '.join(''.join(parser.parts).split())
    pattern=r'([\w .\-]+?) camos \([^)]*max level \d+\)\s*Military Camos 1 to 8 unlock at weapon levels\s*([\d, ]+)\.\s*Special camos:\s*(.*?)\s*Then Gold'
    blocks=list(re.finditer(pattern,body,re.I))
    print('SECONDARY BLOCKS:',len(blocks))
    out=[]
    matched=set()
    for w in catalog['weapons']:
        candidates=[m for m in blocks if norm(m.group(1)).endswith(norm(w['name']))]
        if len(candidates)!=1:
            print('SECONDARY MISSING WEAPON:',w['name'],len(candidates))
            continue
        matched.add(w['id'])
        m=candidates[0]
        levels=[int(x) for x in re.findall(r'\d+',m.group(2))]
        specials=re.findall(r'([^;:]+?)\s*\(Lv\s*(\d+)\):\s*(.*?)\s+in MP,\s*(.*?)\s+in DMZ\s*(?:[;.]|$)',m.group(3).strip(),re.I)
        if len(levels)!=8 or len(specials)!=3:
            print('SECONDARY PARSE FAILURE:',w['name'],repr(m.group(3)))
            raise ValueError('Incomplete secondary camo coverage: '+w['name'])
        print('SECONDARY COVERAGE:',w['name'],len(levels),len(specials))
        for i,c in enumerate(w['camos'][:8]):
            if i>=len(levels):continue
            local=signature(c['mp'])
            out.append(dict(weapon=w['name'],slot=c['id'],field='military-level',local=local,reference=levels[i],status='match' if local==('level',levels[i]) else 'difference'))
        for i,(name,level,mp,dmz) in enumerate(specials[:3]):
            c=w['camos'][8+i]
            for field,local,external in [('name',c['name'],name.strip()),('level',c.get('level'),int(level))]:
                out.append(dict(weapon=w['name'],slot=c['id'],field=field,local=local,reference=external,status='match' if local==external else 'difference'))
            for field,external in [('mp',mp),('dmz',dmz)]:
                local=c.get(field)
                a=signature(local or '')
                b=signature(external)
                status='candidate-match' if a and a==b else 'candidate-difference' if a and b else 'manual-review'
                out.append(dict(weapon=w['name'],slot=c['id'],field=field,local=local,reference=external,status=status))
    print('SECONDARY SUMMARY:',json.dumps(dict(collections.Counter(r['status'] for r in out))))
    for row in out:
        if row['status'] not in ('match','candidate-match'):print('SECONDARY:',json.dumps(row,ensure_ascii=False))
    if len(matched)!=33 or len(out)!=660:raise ValueError('Insufficient secondary coverage: '+str((len(matched),len(out))))
    return out
try:
    report['secondary']=secondary()
except Exception as exc:
    report['source_errors'].append(str(exc))
    print('SECONDARY ERROR:',str(exc))
with open('camo-audit-result.json','w') as f:json.dump(report,f,ensure_ascii=False,indent=2)
if report['source_errors']:raise SystemExit(1)


# One-time Warzone source availability probe; never changes catalog.
print('WARZONE SOURCE PROBE')
for url in ('https://codmunity.gg/camo-tracker/wz-mw4','https://metaradar.gg/modernwarfare4/camo-tracker'):
    try:
        req=urllib.request.Request(url,headers={'User-Agent':'MW4-CAMO one-time catalogue audit'})
        with urllib.request.urlopen(req,timeout=45) as res: raw=res.read(8_000_001)
        if len(raw)>8_000_000: raise ValueError('HTML too large')
        html=raw.decode('utf-8')
        print('WZ SOURCE:',url,'bytes:',len(raw))
        for marker in ('warzoneChallenge','warzone_requirement','warzoneRequirement','wzChallenge','"warzone"','"wz"','__NEXT_DATA__','self.__next_f.push','Night Snow','Kitty Kaos','Harmonic Break','JAK 12','ZLR Talonhawk'):
            print('WZ MARKER:',marker,'count:',html.lower().count(marker.lower()))
        scripts=re.findall(r'<script\b[^>]*\bsrc=["\x27]([^"\x27]+)["\x27]',html,re.I)
        print('WZ PUBLIC SCRIPT COUNT:',len(scripts))
    except Exception as exc:
        print('WZ SOURCE UNAVAILABLE:',url,str(exc))


# Inspect bounded public data around sample camos; do not dump whole pages.
for url in ('https://codmunity.gg/camo-tracker/wz-mw4','https://mw4.gg/camo-tracker/'):
    try:
        req=urllib.request.Request(url,headers={'User-Agent':'MW4-CAMO one-time catalogue audit'})
        with urllib.request.urlopen(req,timeout=45) as res: raw=res.read(8_000_001)
        if len(raw)>8_000_000: raise ValueError('HTML too large')
        html=raw.decode('utf-8')
        print('WZ STRUCTURE SOURCE:',url,len(raw))
        for marker in ('Night Snow','Kitty Kaos','Fractal Snow','warzoneRequirement','warzone_requirement','warzoneChallenge','8 player kills'):
            hits=list(re.finditer(re.escape(marker),html,re.I))
            print('WZ STRUCTURE MARKER:',marker,len(hits))
            for hit in hits[:1]:
                sample=html[max(0,hit.start()-300):hit.end()+500]
                # JSON encoding keeps source content inert in CI logs.
                print('WZ STRUCTURE SAMPLE:',json.dumps(sample,ensure_ascii=True))
        print('WZ STRUCTURE SCRIPT TYPES:',collections.Counter(re.findall(r'<script\b[^>]*\btype=["\x27]([^"\x27]+)["\x27]',html,re.I)))
    except Exception as exc:
        print('WZ STRUCTURE ERROR:',url,str(exc))


# Extract only public challenge records, without executing embedded JavaScript.
url='https://codmunity.gg/camo-tracker/wz-mw4'
with urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'MW4-CAMO one-time catalogue audit'}),timeout=45) as res:
    raw=res.read(8_000_001)
if len(raw)>8_000_000:raise ValueError('HTML too large')
html=raw.decode('utf-8')
records={}
for m in re.finditer(r'\{CamoGrind:"mw4",[^{}]*\}',html):
    fields=dict((k,json.loads(v)) for k,v in re.findall(r'([A-Za-z][A-Za-z0-9_]*):("(?:\\.|[^"\\])*")',m.group()))
    if fields.get('SubCategory') not in ('Special Camos','Completionist'):continue
    if not fields.get('WeaponName') or not fields.get('Name'):continue
    key=(norm(fields['WeaponName']),norm(fields['Name']))
    row={k:fields.get(k) for k in ('WeaponName','Name','Challenge','ChallengeDMZ','ChallengeWZ','SubCategory')}
    if key in records and records[key]!=row:raise ValueError('Conflicting duplicate '+str(key))
    records[key]=row
print('WZ EXTRACT RECORDS:',len(records))
missing=[]
out=[]
for w in catalog['weapons']:
    for c in w['camos']:
        if c['id'] not in ('sp1','sp2','sp3','gold','platinum','harmonic'):continue
        row=records.get((norm(w['name']),norm(c['name'])))
        if not row or blank(row.get('ChallengeWZ')):
            missing.append((w['name'],c['id'],c['name']))
            continue
        out.append(dict(weapon=w['id'],slot=c['id'],**row))
        print('WZ RECORD:',json.dumps(out[-1],ensure_ascii=False))
print('WZ EXTRACT COVERAGE:',len(out),'missing:',json.dumps(missing,ensure_ascii=False))
print('WZ EXTRA WEAPONS:',json.dumps(sorted(set(r['WeaponName'] for r in records.values())-set(w['name'] for w in catalog['weapons']))))
report['warzone']=out
report['warzone_missing']=missing
with open('camo-audit-result.json','w') as f:json.dump(report,f,ensure_ascii=False,indent=2)
if len(out)!=210 or missing:raise ValueError('Incomplete Warzone coverage')
