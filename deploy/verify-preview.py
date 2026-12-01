#!/usr/bin/env python3
"""Verify deployed static files and loopback HTTP using only the standard library."""
import hashlib
import json
import sys
import urllib.error
import urllib.parse
import urllib.request
import zipfile
from pathlib import Path

archive = Path(sys.argv[1])
root = Path('/var/www/wedding')
base = 'http://127.0.0.1:8008'
checks = []
with zipfile.ZipFile(archive) as bundle:
    for name in bundle.namelist():
        if not name.startswith('site/') or name.endswith('/'):
            continue
        relative = name[len('site/'):]
        expected = bundle.read(name)
        actual = (root / relative).read_bytes()
        assert hashlib.sha256(actual).digest() == hashlib.sha256(expected).digest(), relative
        request = urllib.request.Request(base + '/' + urllib.parse.quote(relative), method='HEAD')
        with urllib.request.urlopen(request, timeout=10) as response:
            assert response.status == 200, relative
            assert int(response.headers['Content-Length']) == len(expected), relative
            content_type = response.headers.get_content_type()
            suffix = Path(relative).suffix
            allowed = {
                '.html': ['text/html'], '.css': ['text/css'],
                '.js': ['application/javascript', 'text/javascript'],
                '.webp': ['image/webp'], '.jpg': ['image/jpeg'],
                '.png': ['image/png'], '.mp3': ['audio/mpeg'],
                '.svg': ['image/svg+xml'],
            }.get(suffix)
            if allowed:
                assert content_type in allowed, (relative, content_type)
            checks.append({'file': relative, 'status': response.status, 'content_type': content_type, 'bytes': len(expected)})
with urllib.request.urlopen(base + '/?guest=' + urllib.parse.quote('张先生'), timeout=10) as response:
    assert response.status == 200
    assert '浩楠与艳艳' in response.read().decode('utf-8')
request = urllib.request.Request(base + '/music/zhe-jiu-shi-ai.mp3', headers={'Range': 'bytes=0-1023'})
with urllib.request.urlopen(request, timeout=10) as response:
    assert response.status == 206
    assert response.headers['Content-Range'].startswith('bytes 0-1023/')
    assert len(response.read()) == 1024
try:
    urllib.request.urlopen(base + '/images/does-not-exist.webp', timeout=10)
    raise AssertionError('Missing file must return 404')
except urllib.error.HTTPError as error:
    assert error.code == 404
print(json.dumps({'result': 'passed', 'archive_sha256': hashlib.sha256(archive.read_bytes()).hexdigest(), 'verified_files': len(checks), 'files': checks, 'guest_query': 200, 'audio_range': 206, 'missing_image': 404}, ensure_ascii=False, indent=2))
