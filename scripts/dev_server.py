import csv
import http.server
import json
import mimetypes
import os
import posixpath
import sys
import threading
import urllib.parse

from catalog_utils import COUNTRY_TO_LANG

ROOT_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUBLIC_DIR = os.path.join(ROOT_DIR, "public")
FACES_ROOT = os.environ.get("MOETALK_FACES_DIR", r"F:\TEST\MoeTalk_BA_Faces")
INDEX_CSV = os.path.join(FACES_ROOT, "索引.csv")
DOWNLOADS_CACHE_FILE = os.path.join(ROOT_DIR, ".cache", "local_downloads.json")
LIKES_CACHE_FILE = os.path.join(ROOT_DIR, ".cache", "local_likes.json")
DOWNLOADS_LOCK = threading.Lock()
LIKES_LOCK = threading.Lock()


def read_local_likes(rel_path):
    with LIKES_LOCK:
        try:
            if os.path.isfile(LIKES_CACHE_FILE):
                with open(LIKES_CACHE_FILE, "r", encoding="utf-8") as f:
                    data = json.load(f)
                    return max(0, int(data.get(rel_path, 0)))
        except Exception:
            pass
        return 0


def add_local_like(rel_path):
    with LIKES_LOCK:
        data = {}
        try:
            if os.path.isfile(LIKES_CACHE_FILE):
                with open(LIKES_CACHE_FILE, "r", encoding="utf-8") as f:
                    loaded = json.load(f)
                    if isinstance(loaded, dict):
                        data = loaded
        except Exception:
            data = {}
        nxt = max(0, int(data.get(rel_path, 0))) + 1
        data[rel_path] = nxt
        os.makedirs(os.path.dirname(LIKES_CACHE_FILE), exist_ok=True)
        with open(LIKES_CACHE_FILE, "w", encoding="utf-8") as f:
            json.dump(data, f)
        return nxt


def read_local_downloads():
    with DOWNLOADS_LOCK:
        try:
            if os.path.isfile(DOWNLOADS_CACHE_FILE):
                with open(DOWNLOADS_CACHE_FILE, "r", encoding="utf-8") as f:
                    data = json.load(f)
                    return max(0, int(data.get("total", 0)))
        except Exception:
            pass
        return 0


def add_local_downloads(delta):
    delta = max(1, min(5000, int(delta)))
    with DOWNLOADS_LOCK:
        cur = 0
        try:
            if os.path.isfile(DOWNLOADS_CACHE_FILE):
                with open(DOWNLOADS_CACHE_FILE, "r", encoding="utf-8") as f:
                    cur = max(0, int(json.load(f).get("total", 0)))
        except Exception:
            cur = 0
        nxt = cur + delta
        os.makedirs(os.path.dirname(DOWNLOADS_CACHE_FILE), exist_ok=True)
        with open(DOWNLOADS_CACHE_FILE, "w", encoding="utf-8") as f:
            json.dump({"total": nxt}, f)
        return nxt

mimetypes.add_type("image/webp", ".webp")
mimetypes.add_type("font/woff2", ".woff2")
mimetypes.add_type("application/javascript", ".js")
mimetypes.add_type("application/json", ".json")


def load_sprite_map():
    mapping = {}
    if not os.path.exists(INDEX_CSV):
        print(f"[warn] Local sprite index not found: {INDEX_CSV}", flush=True)
        return mapping
    prefix = "GameData/BLDA/CharFace/"
    with open(INDEX_CSV, "r", encoding="utf-8-sig", newline="") as f:
        reader = csv.DictReader(f)
        for row in reader:
            repo_path = row.get("仓库原路径", "")
            local_rel = row.get("本地文件", "")
            if repo_path.startswith(prefix) and local_rel:
                key = repo_path[len(prefix):].replace("\\", "/")
                mapping[key] = os.path.join(FACES_ROOT, local_rel)
    print(f"[ok] Indexed {len(mapping):,} local sprites from {INDEX_CSV}", flush=True)
    return mapping


class ArchiveHandler(http.server.SimpleHTTPRequestHandler):
    sprite_map = {}

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=PUBLIC_DIR, **kwargs)

    def log_message(self, format, *args):
        # Keep console concise
        pass

    def end_headers(self):
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, HEAD, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "*")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(204)
        self.end_headers()

    def do_HEAD(self):
        self.handle_request(send_body=False)

    def do_GET(self):
        self.handle_request(send_body=True)

    def do_POST(self):
        parsed = urllib.parse.urlparse(self.path)
        req_path = urllib.parse.unquote(parsed.path)
        if req_path == "/api/downloads":
            delta = 1
            try:
                length = int(self.headers.get("Content-Length", "0") or 0)
                if 0 < length <= 4096:
                    raw = self.rfile.read(length).decode("utf-8")
                    body = json.loads(raw)
                    delta = int(body.get("delta", 1))
            except Exception:
                delta = 1
            total = add_local_downloads(delta)
            payload = json.dumps({"ok": True, "total": total, "persisted": True, "source": "local-dev"}).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(payload)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(payload)
            return
        if req_path == "/api/likes":
            rel_path = ""
            try:
                length = int(self.headers.get("Content-Length", "0") or 0)
                if 0 < length <= 4096:
                    raw = self.rfile.read(length).decode("utf-8")
                    body = json.loads(raw)
                    rel_path = str(body.get("path", "")).lstrip("/")
            except Exception:
                rel_path = ""
            if not rel_path:
                self.send_error(400, "Missing path")
                return
            likes = add_local_like(rel_path)
            payload = json.dumps({"ok": True, "likes": likes, "persisted": True, "source": "local-dev"}).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(payload)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(payload)
            return
        self.send_error(405, "Method not allowed")

    def send_file(self, path, send_body=True, cache_max_age=86400):
        if not os.path.isfile(path):
            self.send_error(404, "File not found")
            return
        ext = os.path.splitext(path)[1].lower()
        if ext in (".js", ".mjs"):
            ctype = "application/javascript; charset=utf-8"
        elif ext == ".css":
            ctype = "text/css; charset=utf-8"
        elif ext == ".json":
            ctype = "application/json; charset=utf-8"
        else:
            ctype, _ = mimetypes.guess_type(path)
            ctype = ctype or "application/octet-stream"
        size = os.path.getsize(path)
        self.send_response(200)
        self.send_header("Content-Type", ctype)
        self.send_header("Content-Length", str(size))
        self.send_header("Cache-Control", f"public, max-age={cache_max_age}")
        self.end_headers()
        if send_body:
            with open(path, "rb") as f:
                while True:
                    chunk = f.read(65536)
                    if not chunk:
                        break
                    self.wfile.write(chunk)

    def handle_request(self, send_body=True):
        parsed = urllib.parse.urlparse(self.path)
        req_path = urllib.parse.unquote(parsed.path)

        if req_path == "/api/local":
            payload = json.dumps({
                "local": bool(self.sprite_map),
                "count": len(self.sprite_map),
            }).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(payload)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            if send_body:
                self.wfile.write(payload)
            return

        if req_path == "/api/likes":
            qs = urllib.parse.parse_qs(parsed.query)
            rel_path = (qs.get("path", [""])[0] or "").lstrip("/")
            likes = read_local_likes(rel_path) if rel_path else 0
            payload = json.dumps({"ok": True, "likes": likes, "persisted": True, "source": "local-dev"}).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(payload)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            if send_body:
                self.wfile.write(payload)
            return

        if req_path == "/api/downloads":
            total = read_local_downloads()
            payload = json.dumps({"ok": True, "total": total, "persisted": True, "source": "local-dev"}).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(payload)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            if send_body:
                self.wfile.write(payload)
            return

        if req_path == "/api/geo":
            qs = urllib.parse.parse_qs(parsed.query)
            mock_cc = (qs.get("country", [""])[0] or "").upper()
            valid_cc = mock_cc if mock_cc and mock_cc not in {"XX", "T1"} else None
            payload = json.dumps({
                "country": valid_cc,
                "lang": COUNTRY_TO_LANG.get(valid_cc, "en") if valid_cc else "en",
                "source": "local-mock" if mock_cc else "local-dev",
            }).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(payload)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            if send_body:
                self.wfile.write(payload)
            return

        if req_path.startswith("/sprites/"):
            rel_key = req_path[len("/sprites/"):].lstrip("/")
            local_file = self.sprite_map.get(rel_key)
            if local_file:
                self.send_file(local_file, send_body=send_body, cache_max_age=86400)
            else:
                self.send_error(404, f"Sprite not found: {rel_key}")
            return

        # Serve static files from PUBLIC_DIR safely
        clean_path = posixpath.normpath(req_path).lstrip("/")
        if clean_path == "" or clean_path == ".":
            clean_path = "index.html"
        public_abs = os.path.abspath(PUBLIC_DIR)
        target = os.path.abspath(os.path.join(public_abs, clean_path))
        if os.path.commonpath([public_abs, target]) != public_abs:
            self.send_error(403, "Forbidden")
            return
        if os.path.isdir(target):
            target = os.path.join(target, "index.html")
        if os.path.isfile(target):
            self.send_file(target, send_body=send_body, cache_max_age=60)
        else:
            # SPA fallback to index.html for unknown routes without extensions
            if "." not in os.path.basename(clean_path):
                self.send_file(os.path.join(PUBLIC_DIR, "index.html"), send_body=send_body, cache_max_age=60)
            else:
                self.send_error(404, "Not found")


class ReusableThreadingHTTPServer(http.server.ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True


def main():
    port = int(os.environ.get("PORT", "8080"))
    host = os.environ.get("HOST", "127.0.0.1")
    ArchiveHandler.sprite_map = load_sprite_map()
    server = ReusableThreadingHTTPServer((host, port), ArchiveHandler)
    print(f"[ok] Preview server running at http://{host}:{port}", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
