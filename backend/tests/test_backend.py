"""Backend API tests for By Nass Beauty Lounge."""
import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://nass-velvet-studio.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def session():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ---------- Health ----------
class TestRoot:
    def test_root_message(self, session):
        r = session.get(f"{API}/", timeout=15)
        assert r.status_code == 200
        data = r.json()
        assert "message" in data
        assert "API" in data["message"] or "ready" in data["message"].lower()


# ---------- Bookings ----------
class TestBookings:
    def test_create_booking(self, session):
        payload = {
            "name": "TEST_Sofia Amrani",
            "phone": "+212600000001",
            "service": "Esthétique & Onglerie",
            "date": "2026-02-15",
            "notes": "TEST booking — please ignore",
        }
        r = session.post(f"{API}/bookings", json=payload, timeout=15)
        assert r.status_code == 200, r.text
        b = r.json()
        # Validate response shape and persisted values
        assert b["name"] == payload["name"]
        assert b["phone"] == payload["phone"]
        assert b["service"] == payload["service"]
        assert b["date"] == payload["date"]
        assert b["notes"] == payload["notes"]
        assert isinstance(b.get("id"), str) and len(b["id"]) > 0
        assert "created_at" in b
        # No mongo _id leak
        assert "_id" not in b
        # save id for next test
        pytest.created_id = b["id"]

    def test_list_bookings_contains_created(self, session):
        r = session.get(f"{API}/bookings", timeout=15)
        assert r.status_code == 200
        items = r.json()
        assert isinstance(items, list)
        for it in items:
            assert "_id" not in it
            assert {"id", "name", "phone", "service", "date"}.issubset(it.keys())
        ids = [i["id"] for i in items]
        assert getattr(pytest, "created_id", None) in ids

    def test_create_booking_validation_short_name(self, session):
        bad = {"name": "A", "phone": "+212600000002", "service": "Coiffure", "date": "2026-02-16"}
        r = session.post(f"{API}/bookings", json=bad, timeout=15)
        assert r.status_code == 422

    def test_create_booking_missing_required(self, session):
        bad = {"name": "TEST_X", "phone": "+212600000003"}  # missing service & date
        r = session.post(f"{API}/bookings", json=bad, timeout=15)
        assert r.status_code == 422

    def test_create_booking_without_notes(self, session):
        payload = {
            "name": "TEST_NoNotes",
            "phone": "+212600000004",
            "service": "Regard & Cils",
            "date": "2026-03-01",
        }
        r = session.post(f"{API}/bookings", json=payload, timeout=15)
        assert r.status_code == 200
        b = r.json()
        assert b["notes"] == ""
