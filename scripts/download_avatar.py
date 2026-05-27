"""Download the profile picture of @globalrefriauto by hitting the post owner's profile."""
import instaloader
import sys
import os
from pathlib import Path
import requests

if sys.platform == "win32":
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")

OUT = Path(__file__).parent.parent / "uploads" / "logo"
OUT.mkdir(parents=True, exist_ok=True)

L = instaloader.Instaloader(max_connection_attempts=2, request_timeout=30)
s = L.context._session
s.headers.update({
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
    "X-IG-App-ID": "936619743392459",
    "Referer": "https://www.instagram.com/",
})

# Get profile pic URL via a known post (post lookup works where profile lookup doesn't)
post = instaloader.Post.from_shortcode(L.context, "DX9hYm4D3lM")
# Use only fields already in the shortcode payload (avoid triggering a profile GraphQL query)
owner_username = post.owner_username
node = post._node if hasattr(post, "_node") else {}
owner_data = node.get("owner", {}) if isinstance(node, dict) else {}
full_name = owner_data.get("full_name", "")
profile_pic_url = owner_data.get("profile_pic_url", "")
print(f"Username: {owner_username}")
print(f"Full name: {full_name}")
print(f"Pic URL: {profile_pic_url}")

import json
(OUT.parent / "profile_info.json").write_text(json.dumps({
    "username": owner_username,
    "full_name": full_name,
    "profile_pic_url": profile_pic_url,
}, ensure_ascii=False, indent=2), encoding="utf-8")

# Download pic directly via HTTP
r = requests.get(profile_pic_url, headers={
    "User-Agent": s.headers["User-Agent"],
    "Referer": "https://www.instagram.com/",
}, timeout=30)
if r.status_code == 200:
    dest = OUT / "profile_pic.jpg"
    dest.write_bytes(r.content)
    print(f"[OK] Saved {dest} ({len(r.content)} bytes)")
else:
    print(f"[FAIL] HTTP {r.status_code}")
