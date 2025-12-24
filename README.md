# Frontend Foundation — Auth Swap Demo

This repository demonstrates how to use the `frontend-foundation` template to swap authentication implementation.

## What this demo shows

- Services depend on a stable state contract
- Authentication implementation can be swapped
- No UI or hook changes are required

### Cookie Auth

- Represents server-owned authentication
- Cookie is explicitly stored and readable
- Logout means removing the cookie

### JWT Auth

- Represents client-owned authentication
- Token is explicitly stored and readable
- Logout means removing the token

## Why This Matters

This mirrors real-world state evolution:
LocalStorage → Cookies → JWT → Something else

Without rewriting the application.

This repo intentionally focuses on ONE concern:
**Authentication swap-ability**.

Architecture details live in the template repo:
[Frontend Foundation](https://github.com/NitinNair89/frontend-foundation)
