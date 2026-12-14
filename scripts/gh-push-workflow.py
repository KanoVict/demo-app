import base64, json, os, sys, urllib.request, urllib.error, urllib.parse
repo = sys.argv[1]
path = sys.argv[2]
local = sys.argv[3]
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
        try:
            return e.code, json.loads(e.read().decode() or '{}')
        except Exception:
            return e.code, {}
def enc(p):
    return '/'.join(urllib.parse.quote(s) for s in p.split('/'))
# 1. token check
st, u = req('GET', 'https://api.github.com/user')
print('user', st, u.get('login'))
st, r = req('GET', 'https://api.github.com/repos/' + repo)
print('repo', st, 'permissions', r.get('permissions'))
# 2. get current sha if exists
cur = None
st, d = req('GET', base + enc(path) + '?ref=main')
print('GET current', st)
if st == 200:
    cur = d.get('sha')
# 3. read local blob
import subprocess
out = subprocess.check_output(['git', 'cat-file', 'blob', 'HEAD:' + path], cwd=local)
body = {'message': 'feat: android apk workflow', 'content': base64.b64encode(out).decode(), 'branch': 'main'}
if cur:
    body['sha'] = cur
st, d = req('PUT', base + enc(path), body)
print('PUT', st, json.dumps(d, ensure_ascii=False)[:300])
# 4. verify
st, d = req('GET', base + enc(path) + '?ref=main')
print('VERIFY', st, 'sha', d.get('sha'), 'bytes', d.get('size'))
