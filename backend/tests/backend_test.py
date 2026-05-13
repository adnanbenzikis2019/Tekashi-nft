"""Backend tests for KAGE NEKO landing page API."""
import os
import uuid
import pytest
import requests

BASE_URL = os.environ.get('REACT_APP_BACKEND_URL', 'https://kage-inspire.preview.emergentagent.com').rstrip('/')


@pytest.fixture(scope="module")
def api():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# Root
def test_root(api):
    r = api.get(f"{BASE_URL}/api/")
    assert r.status_code == 200
    data = r.json()
    assert "message" in data
    assert "KAGE NEKO" in data["message"]


# Mint stats
def test_mint_stats(api):
    r = api.get(f"{BASE_URL}/api/mint/stats")
    assert r.status_code == 200
    d = r.json()
    assert d["total_supply"] == 8888
    assert d["price_eth"] == 0.08
    assert d["chain"] == "Ethereum"
    assert d["max_per_wallet"] == 5
    assert "mint_date_iso" in d and d["mint_date_iso"]


# Waitlist - valid email
def test_waitlist_valid_and_idempotent(api):
    email = f"TEST_{uuid.uuid4().hex[:8]}@example.com"
    r1 = api.post(f"{BASE_URL}/api/waitlist", json={"email": email})
    assert r1.status_code == 201, r1.text
    d1 = r1.json()
    assert "id" in d1 and "email" in d1 and "created_at" in d1
    assert d1["email"] == email.lower()

    # Idempotency - same email
    r2 = api.post(f"{BASE_URL}/api/waitlist", json={"email": email})
    assert r2.status_code in (200, 201)
    d2 = r2.json()
    assert d2["id"] == d1["id"]
    assert d2["email"] == d1["email"]


# Waitlist - invalid email
def test_waitlist_invalid_email(api):
    r = api.post(f"{BASE_URL}/api/waitlist", json={"email": "not-an-email"})
    assert r.status_code == 422


# Waitlist count
def test_waitlist_count(api):
    # Ensure at least 1
    api.post(f"{BASE_URL}/api/waitlist", json={"email": f"TEST_{uuid.uuid4().hex[:8]}@example.com"})
    r = api.get(f"{BASE_URL}/api/waitlist/count")
    assert r.status_code == 200
    d = r.json()
    assert "count" in d
    assert isinstance(d["count"], int)
    assert d["count"] >= 1


# Status round-trip
def test_status_create_and_list(api):
    name = f"TEST_{uuid.uuid4().hex[:6]}"
    r = api.post(f"{BASE_URL}/api/status", json={"client_name": name})
    assert r.status_code == 200, r.text
    created = r.json()
    assert created["client_name"] == name
    assert "id" in created

    r2 = api.get(f"{BASE_URL}/api/status")
    assert r2.status_code == 200
    items = r2.json()
    assert any(it.get("client_name") == name for it in items)
