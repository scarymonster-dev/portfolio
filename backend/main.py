import json, os, urllib.request
from datetime import datetime, timezone
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel, Field

ROOT = Path(__file__).resolve().parent.parent
app = FastAPI()


class Message(BaseModel):
    name: str = Field(min_length=1, max_length=80)
    email: str = Field(min_length=3, max_length=120)
    message: str = Field(min_length=1, max_length=1500)


@app.post("/api/contact")
def contact(msg: Message):
    webhook = os.getenv("DISCORD_WEBHOOK")
    if webhook:  # send the message to your Discord channel
        text = f"**{msg.name}** ({msg.email})\n{msg.message}"
        body = json.dumps({"content": text, "allowed_mentions": {"parse": []}}).encode()
        req = urllib.request.Request(webhook, body, {"Content-Type": "application/json", "User-Agent": "portfolio"})
        try:
            urllib.request.urlopen(req, timeout=10)
        except OSError:
            raise HTTPException(502, "Could not deliver message")
    elif os.getenv("RENDER"):  # hosted without a webhook: don't silently lose messages
        raise HTTPException(503, "Contact form not set up")
    else:  # on your laptop: save to a file
        row = {**msg.model_dump(), "time": datetime.now(timezone.utc).isoformat()}
        with open(ROOT / "messages.jsonl", "a", encoding="utf-8") as f:
            f.write(json.dumps(row) + "\n")
    return {"ok": True}


# Serve the frontend (keep this last)
app.mount("/", StaticFiles(directory=ROOT / "frontend", html=True))
