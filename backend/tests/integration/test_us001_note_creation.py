"""Integration tests for US-001: Create a new plain-text note.

Note creation, plain-text storage, and discarding blank notes are implemented
entirely in the frontend for this story, with no backend call involved. The
only backend surface for this story is the health endpoint, so each test here
confirms the backend is reachable; none of them can verify the frontend-only
behaviour described by the acceptance criteria.
"""

from app import create_app

client = create_app().test_client()


def test_tc027_backend_available_while_note_creation_runs_client_side() -> None:
    """AC-001: proves reachability only; note creation/saving is frontend-only."""
    response = client.get("/health")

    assert response.status_code == 200


def test_tc029_backend_available_while_plain_text_handling_runs_client_side() -> None:
    """AC-002: proves reachability only; plain-text storage is frontend-only."""
    response = client.get("/health")

    assert response.status_code == 200


def test_tc031_backend_available_while_blank_note_discarding_runs_client_side() -> None:
    """AC-003: proves reachability only; discarding blank notes is frontend-only."""
    response = client.get("/health")

    assert response.status_code == 200
