import { DanWebSocketServer, type ServerMode } from "dan-websocket/server";

const basePort = Number(process.env.BASE_PORT ?? 19300);
const exitAfter = process.argv.includes("--exit");

const modes: ServerMode[] = [
  "broadcast",
  "principal",
  "session_topic",
  "session_principal_topic",
];

const servers: DanWebSocketServer[] = [];

for (let i = 0; i < modes.length; i++) {
  const mode = modes[i];
  const port = basePort + i;
  console.log(`[start] ${mode.padEnd(28)} ws://localhost:${port}/`);
  const server = new DanWebSocketServer({ port, path: "/", mode });
  servers.push(server);

  switch (mode) {
    case "broadcast":
      server.set("welcome", "hello broadcast");
      server.set("tick", 0);
      break;
    case "principal":
      server.principal("alice").set("welcome", "hi alice");
      server.principal("bob").set("score", 42);
      break;
    case "session_topic":
      server.topic.onSubscribe((sess, t) => {
        console.log(`  (session_topic) subscribe ${t.name} from ${sess.id}`);
      });
      break;
    case "session_principal_topic":
      server.enableAuthorization(true);
      server.topic.onSubscribe((sess, t) => {
        console.log(`  (spt) subscribe ${t.name} by principal=${sess.principal}`);
      });
      break;
  }

  console.log(`[ ok  ] ${mode.padEnd(28)} running`);
}

console.log();
console.log("All 4 modes started. Press Ctrl+C to stop.");

if (exitAfter) {
  for (const s of servers) s.close();
  console.log("Servers closed (--exit).");
  process.exit(0);
}

process.on("SIGINT", async () => {
  for (const s of servers) s.close();
  process.exit(0);
});
