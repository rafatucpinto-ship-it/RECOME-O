# Security Specification — RECOMEÇO

## 1. Data Invariants
1. **Strict Ownership Isolation**: Every document inside `/users/{userId}` and its subcollections (`missionLogs`, `journalEntries`, `reasons`, `letters`) can only be read, queried, created, updated, or deleted by the authenticated, email-verified user whose `request.auth.uid == userId`.
2. **Master Gate Sync**: Subcollection records (`missionLogs`, `journalEntries`, `reasons`, `letters`) cannot exist without an existing parent profile document at `/users/{userId}`.
3. **Immutable Identity & Timestamps**: `userId`, `ownerId`, and `createdAt` can never be modified after creation. `createdAt` and `updatedAt` must equal `request.time`.
4. **Volumetric & Array Boundaries**: Every string enforces exact `size()` limits matching `firebase-blueprint.json`. `notificationTimes` is capped at 6 string elements.
5. **No Shadow Fields**: All `create` operations enforce `hasAll` and `hasOnly`. All `update` operations validate via the entity blueprint helper AND restrict changed keys via `affectedKeys().hasOnly(...)`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Identity Spoofing on User Create**: Creating `/users/alice` while authenticated as `bob`. -> DENIED.
2. **Owner Field Spoofing in Subcollection**: Creating `/users/alice/journalEntries/e1` with `ownerId: "bob"` as `alice`. -> DENIED.
3. **Unverified Email Bypass**: Attempting any read/write with `email_verified: false`. -> DENIED.
4. **Shadow Ghost Field Injection**: Creating `/users/alice` with an extra field `isAdmin: true` or `premium: true`. -> DENIED.
5. **Path ID Poisoning**: Creating `/users/alice/reasons/` with a 1,500-char ID or invalid characters (`../hack`). -> DENIED.
6. **Value Poisoning on Update**: Updating `xp` to `-500` or a string `"99999"` or `unlockedPhase` to `99`. -> DENIED.
7. **Unbounded Array Injection**: Updating `notificationTimes` with 20 entries or a non-string element `[123]`. -> DENIED.
8. **Timestamp Forgery**: Setting `createdAt` to a client timestamp from 2020 instead of `request.time`. -> DENIED.
9. **Immutable Field Tampering**: Updating `userId` or `createdAt` or `journeyStartDate` on an existing profile. -> DENIED.
10. **PII / Cross-User Read Attack**: Authenticated user `bob` calling `get` or `list` on `/users/alice` or `/users/alice/letters`. -> DENIED.
11. **Oversized Payload Attack**: Writing a `5001+` character `content` field in `letters` or `2001+` char `notes` in `journalEntries`. -> DENIED.
12. **Orphan Subcollection Write**: Creating a `missionLog` under `/users/alice/missionLogs/m1` before `/users/alice` exists. -> DENIED.
