#!/usr/bin/env python3
"""Run one interview with substantive answers for demo screenshots."""

from __future__ import annotations

import json
import sys
import urllib.error
import urllib.parse
import urllib.request

BASE = "http://localhost:3000/api"
EMAIL = "real-scores-v2@example.com"
NAME = "Ruslan Kovalenko"

# Solid answers (varied depth) for junior backend first questions per topic.
ANSWERS = {
    "idempotent": (
        "GET, PUT, and DELETE are idempotent: repeating the request does not change the outcome "
        "beyond the first call. POST is not idempotent because each call may create a new resource. "
        "Example: PUT /users/1 with the same body updates the same user to the same state; "
        "POST /users may create duplicates."
    ),
    "primary key": (
        "A primary key uniquely identifies a row and is the main join anchor. A unique constraint "
        "also enforces uniqueness but the row can exist without being the primary identifier. "
        "A foreign key enforces referential integrity to another table's key, e.g. order.user_id -> users.id."
    ),
    "API contract": (
        "An OpenAPI contract documents endpoints, schemas, and errors so frontend, backend, and QA share "
        "one source of truth. It enables codegen, mock servers, and contract tests that catch breaking changes early."
    ),
    "caching": (
        "I cache read-heavy, relatively stable data with TTL and explicit invalidation on writes "
        "(cache-aside). For hot keys I monitor hit rate and stampede risk; invalidate related keys when source data changes."
    ),
    "authentication": (
        "Authentication verifies identity; authorization decides what that identity can do. "
        "JWTs are signed tokens encoding claims; the API validates signature and expiry, then checks roles/scopes per endpoint."
    ),
    "SQL injection": (
        "SQL injection inserts untrusted input into queries. Parameterized queries/prepared statements send data separately "
        "from SQL so user input cannot alter query structure."
    ),
    "race conditions": (
        "Race conditions happen when concurrent operations interleave on shared state. Mitigations include DB transactions "
        "with proper isolation, optimistic locking (version column), or unique constraints to make updates atomic."
    ),
    "synchronous": (
        "Sync request/response keeps the client waiting until work finishes. Async processing hands work to a queue so the API "
        "returns quickly; workers process jobs with retries and idempotency."
    ),
    "unit": (
        "Unit tests isolate functions/modules with mocks. Integration tests exercise real DB/API boundaries. "
        "E2E tests cover critical user flows. In production APIs I log request id, route, latency, and error stacks; "
        "metrics track error rate and p95 latency per endpoint."
    ),
}


def pick_answer(question: str) -> str:
    q = question.lower()
    for key, text in ANSWERS.items():
        if key in q or (key == "idempotent" and "http" in q and "pagination" not in q):
            if key == "idempotent" and "pagination" in q:
                continue
            return text
    if "pagination" in q:
        return (
            "Offset pagination is simple (LIMIT/OFFSET) but slows on large offsets. Cursor pagination uses a stable "
            "ordered key (e.g. created_at, id) and performs better for live feeds; trade-off is harder jumping to arbitrary pages."
        )
    if "index" in q:
        return (
            "Indexes speed lookups but add write overhead and storage. Too many indexes hurt INSERT/UPDATE; "
            "missing indexes cause full scans on large tables."
        )
    if "error responses" in q:
        return (
            "Use proper HTTP status codes, a stable machine-readable code, human message, and optional details field. "
            "4xx for client issues, 5xx for server; never leak stack traces to clients."
        )
    if "cache-aside" in q or "write-through" in q:
        return (
            "Cache-aside: app reads cache, on miss loads DB and populates cache — good for read-heavy endpoints. "
            "Write-through writes cache and DB together — stronger consistency, more write latency."
        )
    if "idor" in q:
        return (
            "Prevent IDOR by authorizing every resource access against the authenticated user/tenant, not just "
            "checking authentication. Use opaque IDs and server-side ownership checks."
        )
    if "xss" in q or "csrf" in q:
        return (
            "Mitigate XSS with output encoding, CSP, and avoiding dangerouslySetInnerHTML. For CSRF use SameSite cookies, "
            "CSRF tokens for cookie-based sessions, or prefer token auth for APIs."
        )
    if "blocking" in q or "non-blocking" in q:
        return (
            "Blocking I/O ties a thread per request; under load you need many threads. Non-blocking I/O with an event loop "
            "handles many concurrent connections with fewer threads, improving scalability for I/O-bound APIs."
        )
    if "job queue" in q or "queue" in q and "email" in q:
        return (
            "Use a queue when work is slow, can fail transiently, or should not block the user — emails, PDFs, webhooks. "
            "Keep the HTTP request for quick validation and enqueue; workers retry with backoff."
        )
    return (
        "I would explain the concept, walk through a concrete example, mention trade-offs, and note how I would test or "
        "observe this in production."
    )


def request_json(method: str, path: str, body: dict | None = None, params: dict | None = None):
    url = BASE + path
    if params:
        url += "?" + urllib.parse.urlencode(params)
    data = None
    headers = {}
    if body is not None:
        data = json.dumps(body).encode()
        headers["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    with urllib.request.urlopen(req, timeout=120) as resp:
        return json.loads(resp.read().decode())


def main() -> int:
    request_json("POST", "/google-auth", {"email": EMAIL, "name": NAME})

    progress = request_json(
        "POST",
        "/assessment",
        {"email": EMAIL, "competence": "Backend", "level": "Junior"},
    )

    step = 0
    while "question" in progress:
        step += 1
        question = progress["question"]
        answer = pick_answer(question)
        print(f"[{step}] {progress['topic'][:50]}… score pending", flush=True)
        progress = request_json(
            "POST",
            "/question-answer",
            {
                "assessmentId": request_json("GET", "/assessment", params={"email": EMAIL})["id"],
                "topic": progress["topic"],
                "questionIndex": progress["questionIndex"],
                "question": question,
                "answer": answer,
            },
        )

        if step > 40:
            print("Too many steps, aborting", file=sys.stderr)
            return 1

    print(json.dumps(progress, indent=2))
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except urllib.error.HTTPError as e:
        print(e.read().decode(), file=sys.stderr)
        raise SystemExit(1)