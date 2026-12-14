import base64, json, os, subprocess, sys, urllib.request, urllib.error, urllib.parse
repo = sys.argv[1]
local = sys.argv[2]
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
def enc(path):
    return '/'.join(urllib.parse.quote(s) for s in path.split('/'))
def main():
    out = subprocess.check_output(['git', 'ls-tree', '-r', 'HEAD'], cwd=local).decode()
    ok = skipped = 0
    for line in out.splitlines():
        parts = line.split(chr(9), 1)
        if len(parts) < 2:
            continue
        meta, path = parts
        fields = meta.split()
        if len(fields) < 3 or fields[1] != 'blob':
            continue
        if path.startswith('.github/workflows'):
            skipped += 1
            print('SKIP workflow:', path)
            continue
        sha = fields[2]
        content = subprocess.check_output(['git', 'cat-file', 'blob', sha], cwd=local)
        cur_sha = None
        st, d = req('GET', base + enc(path) + '?ref=main')
        if st == 200:
            cur_sha = d.get('sha')
        body = {'message': 'feat: aggregate app clone', 'content': base64.b64encode(content).decode(), 'branch': 'main'}
        if cur_sha:
            body['sha'] = cur_sha
        st, d = req('PUT', base + enc(path), body)
        if st in (200, 201):
            ok += 1
        else:
            print('FAILED', path, st, json.dumps(d, ensure_ascii=False)[:200])
            sys.exit(1)
    print('PUSH OK files:', ok, 'skipped_workflow:', skipped)
main()
