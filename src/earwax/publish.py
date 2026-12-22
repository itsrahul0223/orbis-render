"""Publish the QC-approved short through Lumina's YouTube OAuth identity."""
import json
import os
import re
from datetime import datetime, time, timedelta, timezone
from pathlib import Path
from urllib.error import HTTPError
from urllib.parse import urlencode
from urllib.request import Request, urlopen

API = "https://www.googleapis.com/youtube/v3/"
CHANNEL = "UCEAkUCARQO9fsoxI9fQibwQ"
IST = timezone(timedelta(hours=5, minutes=30))
path = Path("rendered/lumina-earwax-short.mp4")
title = "Cotton Bud Se Kaan Saaf Karna? Wax Aur Andar Ja Sakta Hai #Shorts"
description = """WhatsApp par sasti dawa ki jaankari har hafte: Lumina Care channel follow karein https://whatsapp.com/channel/0029Vb9PHDi7IUYOCbDnuX0P

Cotton bud se wax aur andar kaise ja sakta hai? Dekhiye earwax kya karta hai aur kab kaan ki jaanch karani chahiye.

Lumina Care app: https://app.luminamedical.in

General health education. Seek urgent medical care for sudden hearing loss.
Sources: https://www.nhs.uk/conditions/earwax-build-up/
https://www.enthealth.org/conditions/earwax-cerumen-impaction/
https://www.nhs.uk/conditions/hearing-loss/"""


def get_token():
    form = urlencode({
        "client_id": os.environ["YT_OAUTH_CLIENT_ID"],
        "client_secret": os.environ["YT_OAUTH_CLIENT_SECRET"],
        "refresh_token": os.environ["YT_REFRESH_LUMINA"],
        "grant_type": "refresh_token",
    }).encode()
    with urlopen(Request("https://oauth2.googleapis.com/token", form), timeout=30) as response:
        return json.load(response)["access_token"]


def publish():
    token = get_token()

    def request(url, method="GET", data=None, headers=None, timeout=30):
        auth = {"Authorization": "Bearer " + token}
        auth.update(headers or {})
        return urlopen(Request(url, data, auth, method=method), timeout=timeout)

    def read(resource, **params):
        with request(API + resource + "?" + urlencode(params)) as response:
            return json.load(response)

    channels = read("channels", part="snippet,contentDetails", mine="true")["items"]
    if len(channels) != 1 or channels[0]["id"] != CHANNEL:
        raise SystemExit("Verified OAuth identity does not match Lumina")

    uploads = channels[0]["contentDetails"]["relatedPlaylists"]["uploads"]
    occupied = set()
    next_page = None
    while True:
        params = {"part": "contentDetails", "playlistId": uploads, "maxResults": 50}
        if next_page:
            params["pageToken"] = next_page
        page = read("playlistItems", **params)
        ids = [entry["contentDetails"]["videoId"] for entry in page["items"]]
        videos = read("videos", part="snippet,status", id=",".join(ids))["items"] if ids else []
        for row in videos:
            row_title = row["snippet"]["title"]
            if row_title == title:
                print(json.dumps({"existing_video": row["id"], "status": row["status"]}))
                return
            if re.search(r"\bear\s*wax\b|\bcotton\s*(bud|swab)s?\b", row_title, re.I):
                raise SystemExit("Possible duplicate title in authenticated inventory: " + row_title)
            publish_at = row["status"].get("publishAt")
            if publish_at:
                occupied.add(datetime.fromisoformat(publish_at.replace("Z", "+00:00")).astimezone(IST).date())
        next_page = page.get("nextPageToken")
        if not next_page:
            break

    now = datetime.now(IST)
    candidate = datetime.combine(now.date(), time(9, 7), IST)
    while candidate <= now + timedelta(hours=1) or candidate.date() in occupied:
        candidate += timedelta(days=1)
    publish_at = candidate.astimezone(timezone.utc).isoformat().replace("+00:00", "Z")
    status = {
        "privacyStatus": "private", "publishAt": publish_at, "selfDeclaredMadeForKids": False,
        "containsSyntheticMedia": True,
    }
    snippet = {
        "title": title, "description": description, "defaultLanguage": "hi", "defaultAudioLanguage": "hi",
        "categoryId": "27", "tags": ["cotton bud", "earwax", "kaan saaf kaise kare", "ear cleaning Hindi", "Lumina Care"],
    }
    body = json.dumps({"snippet": snippet, "status": status}).encode()
    headers = {"Content-Type": "application/json; charset=UTF-8", "X-Upload-Content-Type": "video/mp4",
               "X-Upload-Content-Length": str(path.stat().st_size)}
    endpoint = "https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status"
    with request(endpoint, "POST", body, headers) as response:
        session = response.headers["Location"]
    with request(session, "PUT", path.read_bytes(), {"Content-Type": "video/mp4"}, timeout=300) as response:
        result = json.load(response)
    video_id = result["id"]
    print("UPLOADED " + video_id, flush=True)
    verified = read("videos", part="snippet,status", id=video_id)["items"][0]
    if verified["snippet"]["channelId"] != CHANNEL or not verified["status"].get("publishAt"):
        raise SystemExit("Upload created but its schedule could not be verified: " + video_id)
    print(json.dumps({"video_id": video_id, "publish_at": verified["status"]["publishAt"], "title": title}))


if __name__ == "__main__":
    try:
        publish()
    except HTTPError as failure:
        try:
            reason = json.load(failure).get("error", {})
            reason = reason.get("message", "") if isinstance(reason, dict) else reason
        except (ValueError, TypeError):
            reason = "unstructured response"
        raise SystemExit(f"YouTube API HTTP {failure.code}: {reason}") from None
