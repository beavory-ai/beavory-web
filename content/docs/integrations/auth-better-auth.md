---
title: Better Auth
description: Use a Better Auth instance to authenticate Beavory server routes with @beavory/auth-better-auth.
readme: integrations/auth/better-auth/README.md
---

Pass your configured Better Auth instance as auth. Delegates to auth.api.getSession({ headers }); you own its database and HTTP handlers.

Install this package alongside `@beavory/core`, `@beavory/server` and their required peers.

```ts
import { BetterAuth } from "@beavory/auth-better-auth";

const provider = new BetterAuth({ auth });
// Configure: new Beavory({ server: { auth: { provider } } })
```

Login, token issuance/refresh, user storage and custom route protection remain
developer-owned. See the [server authentication guide](/docs/server/auth).
