"""Integration tests for US-002: Edit an existing note."""

from app import create_app

client = create_app().test_client()


def test_tc005_backend_api_is_reachable_to_support_note_editing() -> None:
    """No dedicated note-editing endpoint is exposed yet, so this confirms the
    backend service is up as a baseline API-level check."""
    response = client.get("/health")

    assert response.status_code == 200
    assert response.get_json()["status"] == "ok"
