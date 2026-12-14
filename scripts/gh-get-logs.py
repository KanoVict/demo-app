import json, os, re, sys, urllib.request, urllib.error
token = os.environ['GH_TOKEN']
repo, run = sys.argv[1], sys.argv[2]
H = {'Authorization': 'Bearer ' + token, 'Accept': 'application/vnd.github+json'}
def get(url):
    r = urllib.request.Request(url, headers=H)
    try:
        with urllib.request.urlopen(r, timeout=120) as resp:
            return resp.status, resp.read()
    except urllib.error.HTTPError as e:
        return e.code, e.read()
st, data = get('https://api.github.com/repos/' + repo + '/actions/runs/' + run + '/jobs?per_page=5')
jobs = json.loads(data.decode()).get('jobs', [])
out = []
for j in jobs:
    out.append('job %s %s %s %s' % (j['id'], j['name'], j['status'], j.get('conclusion')))
job_id = str(jobs[0]['id'])
st, raw = get('https://api.github.com/repos/' + repo + '/actions/jobs/' + job_id + '/logs')
out.append('log status %s bytes %d' % (st, len(raw)))
txt = raw.decode('utf-8', 'replace')
lines = [l for l in txt.splitlines() if l.strip()]
hits = [i for i, l in enumerate(lines) if re.search(r'error|Error|ERROR|failed|Failed|Exception|No such|ENOENT|not found|command not found|Cannot|exit code|Exit code|ERR_', l)]
out.append('total lines %d hits %d' % (len(lines), len(hits)))
for i in hits[:40]:
    out.append('>> ' + lines[i][:220])
out.append('--- tail ---')
for l in lines[-35:]:
    out.append('> ' + l[:220])
with open(sys.argv[3], 'w', encoding='utf-8') as f:
    f.write('\n'.join(out))
