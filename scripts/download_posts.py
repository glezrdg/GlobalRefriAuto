"""Download specific Instagram posts by shortcode."""
import instaloader
import sys
import os
import time
from pathlib import Path

if sys.platform == "win32":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

SHORTCODES = [
    "DX9hYm4D3lM",
    "DX94JbpFcab",
    "DXzPSSZjpOw",
    "DXjxluSDpg_",
    "DYXPj5hGvUG",
]

OUT = Path(__file__).parent.parent / "uploads" / "instagram"
OUT.mkdir(parents=True, exist_ok=True)

L = instaloader.Instaloader(
    download_pictures=True,
    download_videos=True,
    download_video_thumbnails=True,
    save_metadata=True,
    compress_json=False,
    filename_pattern="{shortcode}",
    max_connection_attempts=2,
    request_timeout=30,
)

# Mimic browser headers
s = L.context._session
s.headers.update({
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "X-IG-App-ID": "936619743392459",
    "Referer": "https://www.instagram.com/",
    "Accept-Language": "en-US,en;q=0.9",
})

ok, fail = [], []
for sc in SHORTCODES:
    try:
        post = instaloader.Post.from_shortcode(L.context, sc)
        L.download_post(post, target=str(OUT))
        print(f"[OK] {sc} | {post.typename} | {post.likes} likes | {(post.caption or '')[:60]}")
        ok.append(sc)
        time.sleep(3)
    except Exception as e:
        print(f"[FAIL] {sc}: {str(e)[:120]}")
        fail.append((sc, str(e)[:120]))

print(f"\n=== Done. OK={len(ok)} FAIL={len(fail)} ===")
for sc, err in fail:
    print(f"  {sc}: {err}")
