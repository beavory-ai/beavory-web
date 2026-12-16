---
title: Controller
description: The Controller owns one Agent, its plugins and storage lifecycle, and creates and restores Sessions.
---

A `Controller` owns one [Agent](/docs/reference/agent). It initializes plugins and the storage backend, and creates and restores [Sessions](/docs/reference/session). Without a storage plugin it uses an in-memory backend.

Creating an Agent never creates a Controller. A Controller binds its Agent for life: an Agent can belong to one Controller only.

## Usage example

```ts
import { Agent, Controller } from "@tessar/core";
import { OpenAIChat } from "@tessar/openai";

const agent = new Agent({
  id: "assistant",
  model: new OpenAIChat({
    apiKey: process.env.OPENAI_API_KEY!,
    model: process.env.OPENAI_MODEL!,
  }),
});
const controller = new Controller({ id: "my-app", agent });

try {
  await controller.initialize();
  const session = await controller.createSession({
    threadId: "conversation-42",
    scope: { userId: "demo-user" },
  });
  await session.followUp("Hello");
} finally {
  await controller.dispose();
}
```

## Constructor

```ts
new Controller(options: { id: string; agent: Agent; plugins?: readonly Plugin[] })
```

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `id` (required) | `string` | | Non-empty ID. Only one live Controller per ID is allowed in a process. |
| `agent` (required) | `Agent` | | The Agent this Controller owns. Throws `AgentAlreadyBound` if another Controller owns it. |
| `plugins` | `readonly Plugin[]` | `[]` | Plugins set up by `initialize()`. See [plugins and hooks](/docs/plugins/plugins-and-hooks). |

## Properties

| Name | Type | Description |
| --- | --- | --- |
| `id` | `string` | The Controller ID. |
| `agent` | `Agent` | The owned Agent. |
| `plugins` | `{ attach, detach }` | Runtime plugin management. See below. |

## Methods

### initialize()

```ts
initialize(): Promise<void>
```

Sets up plugins, selects the storage backend and emits `ready`. Calling it again returns the same promise. Every other method except `isReady()` and `dispose()` throws `ControllerNotReady` until it resolves. If setup fails, plugins are disposed and the promise rejects.

### isReady()

```ts
isReady(): boolean
```

`true` after `initialize()` succeeds and before `dispose()` starts.

### createSession()

```ts
createSession(options?: SessionOptions): Promise<Session>
```

Creates and stores a new Session for this Controller's Agent.

| Name | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | generated | Session ID. Throws `RegistrationConflict` if it exists. |
| `scope` | `Scope` | `{}` | Filters every Thread the Session reads or creates. |
| `model` | `Model \| ModelRef` | Agent default | Initially selected model. |
| `metadata` | `JsonObject` | `{}` | Stored with the Session. Read it with `session.metadata()`. |
| `threadId` | `string` | | Creates a new Thread with this ID and selects it. Throws `RegistrationConflict` if the Thread exists. Without it, call `session.thread.create()` or `session.thread.switch()` before the first `followUp()`. |

### getSession()

```ts
getSession(id: string, query?: { scope?: Scope }): Promise<Session | null>
```

Restores a stored Session, or returns `null` if it does not exist or does not match `scope`. Throws `SessionAgentMismatch` if it belongs to another Agent and `ThreadNotFound` if its selected Thread is gone. A restored Session never resumes unfinished work by itself; call [`session.resume()`](/docs/reference/session#resume) or [`session.recover()`](/docs/reference/session#recover).

### listSessions()

```ts
listSessions(query?: { scope?: Scope; limit?: number; cursor?: string }): Promise<Page<SessionRecord>>
```

Lists stored Session records for this Agent as `{ items, nextCursor }`. `limit` defaults to 50 and must be between 1 and 200.

| `SessionRecord` field | Type |
| --- | --- |
| `id`, `agentId` | `string` |
| `scope` | `Scope` |
| `metadata` | `JsonObject` |
| `selectedThreadId` | `string \| null` |
| `selectedModel` | `{ ref: ModelRef; options?: JsonObject; connection? }` |
| `revision` | `number` |
| `createdAt`, `updatedAt` | `string` (ISO time) |

### plugins.attach()

```ts
plugins.attach(plugin: Plugin): Promise<void>
```

Sets up a plugin on a ready Controller.

### plugins.detach()

```ts
plugins.detach(id: string): Promise<void>
```

Disposes a plugin by ID. A plugin that registered the storage backend cannot be detached.

### dispose()

```ts
dispose(): Promise<void>
```

Waits for initialization, closes live Sessions (discarding queued input and emitting `session.closed`), shuts down the Agent, emits `shutdown`, then disposes plugins and the default in-memory backend. Calling it again returns the same promise. A disposed Controller cannot be initialized again.

## Related

- [Sessions and threads guide](/docs/sessions-and-threads)
- [Plugins and hooks guide](/docs/plugins/plugins-and-hooks)
- [Agent](/docs/reference/agent)
- [Session](/docs/reference/session)
- [Events and hooks](/docs/reference/events-and-hooks)
