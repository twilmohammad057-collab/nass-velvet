from fastapi import FastAPI, APIRouter, BackgroundTasks
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import requests as req_lib
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI(title="By Nass Beauty Lounge API")
api_router = APIRouter(prefix="/api")

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# ---------- Models ----------
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class BookingCreate(BaseModel):
    name: str = Field(..., min_length=2, max_length=80)
    phone: str = Field(..., min_length=7, max_length=30)
    service: str = Field(..., min_length=2, max_length=120)
    date: str = Field(..., min_length=4, max_length=60)
    notes: Optional[str] = Field(default="", max_length=500)


class Booking(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    service: str
    date: str
    notes: str = ""
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# ---------- WhatsApp notification ----------
def _send_whatsapp_notification(booking: dict):
    """
    Fire-and-forget WhatsApp notification to salon owner.

    Supports two backends via env vars:
      A) Green-API:
         GREENAPI_INSTANCE_ID  — your instanceId
         GREENAPI_TOKEN        — your apiTokenInstance
         SALON_WHATSAPP        — owner's number without '+' (default: 212660299190)

      B) Generic webhook (Twilio, Make, etc.):
         WHATSAPP_WEBHOOK_URL  — full POST URL
    """
    message = (
        "\U0001f338 *Nouvelle réservation — By Nass Beauty Lounge*\n\n"
        f"\U0001f464 Nom : {booking['name']}\n"
        f"\U0001f4de Tél : {booking['phone']}\n"
        f"\U0001f485 Service : {booking['service']}\n"
        f"\U0001f4c5 Date : {booking['date']}\n"
        f"\U0001f4dd Notes : {booking.get('notes') or '—'}\n\n"
        f"Réservation ID : {booking.get('id', '—')}"
    )

    # ── Option A: Green-API ──
    instance_id = os.environ.get("GREENAPI_INSTANCE_ID", "")
    token = os.environ.get("GREENAPI_TOKEN", "")
    if instance_id and token:
        owner = os.environ.get("SALON_WHATSAPP", "212682388345")
        url = (
            f"https://api.green-api.com/waInstance{instance_id}"
            f"/sendMessage/{token}"
        )
        payload = {"chatId": f"{owner}@c.us", "message": message}
        try:
            resp = req_lib.post(url, json=payload, timeout=10)
            resp.raise_for_status()
            logger.info("WhatsApp notification sent via Green-API")
        except Exception as exc:
            logger.warning(f"Green-API notification failed: {exc}")
        return

    # ── Option B: Generic webhook ──
    webhook_url = os.environ.get("WHATSAPP_WEBHOOK_URL", "")
    if webhook_url:
        try:
            resp = req_lib.post(
                webhook_url,
                json={"message": message, "booking": booking},
                timeout=10,
            )
            resp.raise_for_status()
            logger.info("WhatsApp notification sent via webhook")
        except Exception as exc:
            logger.warning(f"Webhook notification failed: {exc}")


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "By Nass Beauty Lounge — API ready"}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    return status_checks


@api_router.post("/bookings", response_model=Booking)
async def create_booking(payload: BookingCreate, background_tasks: BackgroundTasks):
    booking = Booking(**payload.model_dump())
    doc = booking.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.bookings.insert_one(doc)
    # Silently notify salon owner via WhatsApp in the background
    background_tasks.add_task(_send_whatsapp_notification, doc)
    return booking


@api_router.get("/bookings", response_model=List[Booking])
async def list_bookings():
    items = await db.bookings.find({}, {"_id": 0}).sort("created_at", -1).to_list(500)
    for it in items:
        if isinstance(it.get('created_at'), str):
            it['created_at'] = datetime.fromisoformat(it['created_at'])
    return items


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
