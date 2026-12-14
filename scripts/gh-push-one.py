import base64, json, os, sys, urllib.request, urllib.error, urllib.parse
repo, path, local = sys.argv[1], sys.argv[2], sys.argv[3]
token = os.environ['GH_TOKEN']
base = 'https://api.github.com/repos/' + repo + '/contents/'
def req(method, url, body=None):
    r = urllib.request.Request(url, method=method)
    r.add_header('Authorization', 'Bearer ' + token)
    r.add_header('Accept', 'application/vnd.github+json')
    r.add_header('Content-Type', 'application/json')
    data = json.dumps(body).encode() if body is not None else None
    try:
        with urllib.request.urlopen(r, data=data, timeout=180) as resp:
            return resp.status, json.loads(resp.read().decode() or '{}')
    except urllib.error.HTTPError as e:
        try: return e.code, json.loads(e.read().decode() or '{}')
        except Exception: return e.code, {}
def enc(p): return '/'.join(urllib.parse.quote(s) for s in p.split('/'))
cur = None
st, d = req('GET', base + enc(path) + '?ref=main')
if st == 200: cur = d.get('sha')
content = open(os.path.join(local, path.replace('/', os.sep)), 'rb').read()
body = {'message': 'fix: allow esbuild build in CI', 'content': base64.b64encode(content).decode(), 'branch': 'main'}
if cur: body['sha'] = cur
st, d = req('PUT', base + enc(path), body)
print('PUT', st, 'sha', (d.get('content') or {}).get('sha'))
