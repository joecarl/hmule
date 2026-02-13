import { Core } from "./core/Core";

console.log("Starting hMule (TypeScript Port)...");
const app = Core.getInstance();

// Mock adding a server
app.serverList.addServer(0x7f000001, 4661, "Localhost Mock Server");

// Keep alive
setInterval(() => {
  if (app.isRunning()) {
    // Heartbeat
  }
}, 1000);
