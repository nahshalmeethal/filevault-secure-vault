"""Real-time sync — Enhancement 6.

A tiny in-process WebSocket hub: each logged-in user opens
``/ws?token=<JWT>`` and stays connected; the server broadcasts a
``file_changed`` event to that user's connections whenever one of
their files is uploaded, deleted, given a new version, restored,
or shared.

This is in-process only — it works with a single uvicorn worker
(the way FileVault is run). With multiple workers a message broker
(Redis etc.) would be needed; that is out of scope and stated in
the README.
"""
import json
from datetime import datetime, timezone

from fastapi import WebSocket


class ConnectionManager:
    def __init__(self):
        # username -> set of open websockets
        self.connections: dict[str, set[WebSocket]] = {}

    async def connect(self, username: str, ws: WebSocket) -> None:
        await ws.accept()
        self.connections.setdefault(username, set()).add(ws)

    def disconnect(self, username: str, ws: WebSocket) -> None:
        conns = self.connections.get(username)
        if conns is not None:
            conns.discard(ws)
            if not conns:
                self.connections.pop(username, None)

    async def broadcast(self, username: str, event: dict) -> None:
        """Send an event dict to every connection of one user."""
        payload = {
            "type": "file_changed",
            "timestamp": datetime.now(timezone.utc).isoformat(),
            **event,
        }
        dead = []
        for ws in list(self.connections.get(username, set())):
            try:
                await ws.send_text(json.dumps(payload))
            except Exception:
                dead.append(ws)
        for ws in dead:
            self.disconnect(username, ws)


manager = ConnectionManager()
