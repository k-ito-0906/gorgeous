import asyncio
import random
from fastapi import FastAPI, WebSocket
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.websocket("/ws/telemetry")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    try:
        while True:
            # サイバーパンクUIに映えるダミーデータを生成
            data = {
                "cpu_temp": round(random.uniform(40.0, 95.0), 1),
                "network_load": random.randint(10, 100),
                "memory_usage": round(random.uniform(2.0, 32.0), 2),
                "system_status": random.choice(["OPTIMAL", "OPTIMAL", "WARNING", "CRITICAL"])
            }
            await websocket.send_json(data)
            await asyncio.sleep(0.5)
    except Exception as e:
        print(f"Connection closed: {e}")