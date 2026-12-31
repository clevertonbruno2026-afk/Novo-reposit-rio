# Security Specification — Pro Manager 27 Online Multiplayer

## 1. Data Invariants
1. **No PII in public collections**: `/onlineProfiles/{userId}` stores only public manager nicknames, club IDs, and match stats. No emails, phones, or addresses are persisted.
2. **Verified Identity**: All writes require `request.auth != null && request.auth.token.email_verified == true`.
3. **Immutable Ownership**: `userId`, `hostUid`, `uid`, `roomId`, `senderUid`, and `createdAt`/`joinedAt` cannot be altered after creation.
4. **Master Gate on Subcollections**: Access to `matches` and `messages` strictly verifies parent membership via `exists(/databases/$(database)/documents/onlineRooms/$(roomId)/members/$(request.auth.uid))`.
5. **Terminal State Locking**: Once a `RoomMatch` reaches `status == 'finished'` or an `OnlineRoom` reaches `status == 'finished'`, subsequent updates are blocked.
6. **Strict Schema & Bounds**: Every string checks `.size()` bounds, every ID matches `^[a-zA-Z0-9_\-]+$`, every array checks `.size() <= MAX` and first-element type when non-empty.
7. **Server Timestamps**: `createdAt`, `joinedAt`, and `updatedAt` must strictly equal `request.time`.

## 2. Dirty Dozen Attack Payloads (All Must Return PERMISSION_DENIED)
1. Shadow field injection on `/onlineProfiles/{uid}` (`{ ..., isAdmin: true }`).
2. Identity spoofing creating `/onlineProfiles/otherUid` with `userId: 'otherUid'`.
3. Forged client timestamp on `/onlineRooms/{roomId}` (`createdAt: '2020-01-01'`).
4. ID poisoning on `/onlineRooms/<150-char-junk>` or `/onlineRooms/bad$id`.
5. Non-host starting a league (`update status: 'active'` by non-host).
6. Joining a room without matching `memberUid == request.auth.uid`.
7. Creating a `RoomMessage` pretending to be another manager (`senderUid != request.auth.uid`).
8. Updating a `RoomMessage` after creation (immutable chat history).
9. Modifying a finished `RoomMatch` (`status: 'finished' -> 'scheduled'`).
10. Injecting oversized `highlights` array (`size > 15`) into `RoomMatch`.
11. Sending a chat message > 240 chars (`text: 'x'.repeat(300)`).
12. Unscoped `list` query on `/onlineRooms` attempting to scrape private rooms (`isPublic == false` where user is not host).
