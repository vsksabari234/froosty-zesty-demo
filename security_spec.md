# Frosty Zesty Menu Reviews — Security Spec

## Data Invariants
1. **Menu Item Validity**: Every review's `menuItemId` must belong to the exact allowlist of 11 verified Frosty Zesty menu items (`ice-cream-scoops`, `ice-cream-chocolate-bowl`, `ice-cream-mango-sundae`, `falooda-classic`, `milkshake-signature`, `mojito-refreshing`, `fresh-juice-press`, `golden-fries-plate`, `chilli-chicken`, `chicken-nuggets`, `chicken-lollipop`).
2. **One Verified Author Per Review**: Only signed-in users with `request.auth.token.email_verified == true` may create, update, or delete reviews. `authorUid` must equal `request.auth.uid` on create and is immutable on update.
3. **One Review Per User Per Menu Item**: Document ID must strictly equal `{authorUid}_{menuItemId}` and pass `^[a-zA-Z0-9_\-]+$` (<= 128 chars).
4. **No PII**: `/menuReviews` stores only `menuItemId`, `authorUid`, `authorName`, `rating`, `comment`, `createdAt`, and `updatedAt` — never email, phone, or address.
5. **Temporal Integrity**: `createdAt` and `updatedAt` must equal `request.time` on create; `createdAt` is immutable and `updatedAt` must equal `request.time` on update.
6. **Strict Schema & Bounds**: `authorName` (1..60 chars), `comment` (1..400 chars), `rating` (integer 1..5). Shadow/extra fields are rejected by `hasAll` + `hasOnly` on create and `affectedKeys().hasOnly(...)` on update.
7. **Bounded Public Reads**: `list` queries are capped at `limit <= 200` to prevent unbounded collection scraping.

## Dirty Dozen Payloads (Must All Return `PERMISSION_DENIED`)
1. **Unauthenticated Create**: Create review with `request.auth == null`.
2. **Unverified Email Create**: Create review with `email_verified == false`.
3. **Identity Spoofing**: User `alice` creates review with `authorUid: "bob"`.
4. **Duplicate / Arbitrary Doc ID**: User `alice` creates review at `/menuReviews/random_id_99` instead of `alice_falooda-classic`.
5. **Unknown Menu Item**: Create review with `menuItemId: "non-existent-dish"`.
6. **Ghost / Shadow Field**: Create review with extra field `{ isAdmin: true }` or `{ verifiedPurchase: true }`.
7. **Rating Out of Range**: Create review with `rating: 6` or `rating: 0`.
8. **Rating Type Poisoning**: Create review with `rating: "5"` or `rating: 4.5`.
9. **Oversized Comment (DoW)**: Create review with 500-char `comment` (exceeds 400).
10. **Forged Timestamp**: Create review with client-supplied past timestamp instead of `request.time`.
11. **Cross-User Update/Delete**: User `bob` attempts to update or delete `alice_falooda-classic`.
12. **Immutable Field Mutation / Unbounded List**: User `alice` updates `createdAt` or `menuItemId` on her review, or queries `/menuReviews` with `limit > 200`.
