---
name: web-app-auth
description: "Login pattern for personal web apps that are deployed beyond this machine and hold something sensitive: fixed username Thomas, per-project AUTH_PASSWORD, no auth in local dev. Use when: adding auth or a login to a project, deploying a project that holds sensitive data, password-protecting an app, auth question."
---

# Authentication for personal web apps

The root `Development Base/CLAUDE.md` keeps only the always-on rule (default to no auth); this file owns the pattern.

Distilled from Finance Dashboard's ADR-029 (`projects/Finance
Dashboard/.claude/DECISIONS.md`) — read that ADR for the full reasoning, the rejected
alternatives (a centralized `auth.vdwolde.com` broker shared across every project, one
password reused across every project, a third-party hosted identity provider), and the
tradeoffs it accepts. This file holds only the cross-project pattern. The working reference is
`projects/Finance Dashboard/server/auth/password.ts`, `server/routes/auth.ts` and the guards in `server/config.ts`:
read those three before writing a second version.

- **Default to no auth.** Most personal projects on this machine are simple local
  single-user tools (a scraper, a party game, a desktop utility) with no real login
  boundary to protect — the same reasoning Finance Dashboard's own ADR-011 already uses
  for its *local* runs applies to a whole project when nothing it holds is sensitive:
  anyone who can reach the process already has full access to the machine it runs on.
  Don't scaffold a login screen "just in case" — that's exactly the speculative-feature
  case root CLAUDE.md § Coding principles' simplicity ladder exists to catch.
- **When a project is deployed somewhere reachable beyond the owning machine and
  actually holds something worth gating** (real financial data, anything else
  genuinely sensitive), or when Thomas explicitly asks for auth on a project that
  doesn't strictly need it, implement it with the same pattern every time — don't
  reach for passkey/WebAuthn by default (it was Finance Dashboard's original design;
  the device-enrollment ceremony proved consistently cumbersome enough on a new device
  that ADR-029 replaced it):
  - **Username is always `Thomas`** — a fixed constant in code, not a secret, not
    configurable.
  - **Password is chosen per project**, asked of Thomas directly when building that
    project — never a single password shared across projects (a leak or weak
    implementation in one project must never compromise another's login). Comes from
    one env var (`AUTH_PASSWORD` by convention), read through the project's one config
    module like every other secret (root CLAUDE.md § Security defaults) — never hardcoded,
    never committed, never logged. Thomas sets the value in the platform's environment settings; an agent never
    asks for it in the chat, writes it to a file or picks it.
  - **Fail closed.** In production the server refuses to boot when `AUTH_PASSWORD` or the signing secret
    (`SESSION_COOKIE_SECRET`, a separate random value of 32 characters or more, never the password) is missing or
    empty. A labelled default exists for local dev only. A missing secret must never mean "no login" or "the
    default password".
  - **Compare with `crypto.timingSafeEqual`** on both username and password (guard the
    length check first — it throws on mismatched buffer lengths).
  - **A signed, HttpOnly, `SameSite=Strict` session cookie** is the sole source of
    truth for "is this request authenticated" afterward. It is `Secure` in production, has an expiry, and carries only
    a random session id. The session itself is a row on the server, so logout ends it there and "log out everywhere"
    is possible. An app with no database may put a signed expiry in the cookie instead; then write down that logout
    cannot revoke a stolen cookie, only a new signing secret can.
  - **Guard every route on the server, by default.** One hook covers the whole API and data files, and the open routes
    are a short written list (login, health check, the static login page). A new route is closed until someone lists
    it. A check in the browser only decides what to show.
  - **Slow down guessing.** After 5 failed logins in an hour each next try waits 30 s, doubling to 15 minutes:
    `429` with `Retry-After`, counted on the server for the whole app, not per browser. The failure message never
    says which of the two fields was wrong.
  - **Local dev skips auth entirely**, gated on the same `NODE_ENV`/environment check
    every other dev/prod split in the project already uses — a login prompt on
    `localhost` protects nothing an OS login doesn't already. **That holds only on loopback:** outside production the
    server binds `127.0.0.1` and refuses to boot on a LAN or wildcard host, because that would publish the whole app
    without a login.
  - No centralized/shared identity system across projects, and no third-party
    identity provider — every project that needs auth owns its own login
    independently, so a compromise of one never implies access to another.

## Done when

Prove each one against a running production build (`NODE_ENV=production`, throwaway secrets, loopback) or in a test that
does the same. Report each as `pass`, `fail`, `unavailable` or `blocked`.

- [ ] Without `AUTH_PASSWORD` the server does not boot; the same without the signing secret.
- [ ] **Every** registered route answers `401` without a cookie, except the written list. Take the routes from the
      framework's own route table, not from memory, and give the count: "38 of 38 closed, 3 open by design".
- [ ] A wrong password, a wrong username, an empty body and a password of another length all give the same `401`.
- [ ] A cookie with one changed character, an expired one, and one used again after logout are each refused.
- [ ] The sixth failed login in a row gets `429` with `Retry-After`.
- [ ] The cookie has `HttpOnly`, `Secure`, `SameSite=Strict` and an expiry in the real response header.
- [ ] With `NODE_ENV` unset and the host set to `0.0.0.0`, the server does not boot.
- [ ] No password, secret or cookie value in the logs, the repository or the client bundle.
