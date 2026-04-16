# danws-sample-typescript

Minimal TypeScript/Node.js sample demonstrating the 4 server modes of
[`dan-websocket`](https://www.npmjs.com/package/dan-websocket) pulled
directly from npmjs.org.

## Why

To give new users a copy-paste working project that spins up every mode
(`broadcast`, `principal`, `session_topic`, `session_principal_topic`)
without having to study the library sources first.

## What it does

Starts one server per mode on consecutive ports (default `19300`–`19303`),
performs a minimal mode-specific API call, and keeps them running.

## Requirements

- Node.js 20+
- npm 10+

## Run

```bash
npm install
npm start
```

Smoke test (start-and-exit):

```bash
npm run smoke
```

Override base port:

```bash
BASE_PORT=20000 npm start
```

## Expected output

```
[start] broadcast                    ws://localhost:19300/
[ ok  ] broadcast                    running
[start] principal                    ws://localhost:19301/
[ ok  ] principal                    running
[start] session_topic                ws://localhost:19302/
[ ok  ] session_topic                running
[start] session_principal_topic      ws://localhost:19303/
[ ok  ] session_principal_topic      running

All 4 modes started. Press Ctrl+C to stop.
```

## Modes at a glance

| Mode | Shared state | Auth required | Topics |
|------|---|---|---|
| `broadcast` | 1 global | no | no |
| `principal` | per user | yes | no |
| `session_topic` | per session | no | yes |
| `session_principal_topic` | per session | yes | yes |

## License

MIT
