// Creates a long random key in .home-api-key (git-ignored) and prints it once.
// The same key must be stored as the HOME_API_KEY secret of your MCP Worker.
import { randomBytes } from "node:crypto";
import { existsSync, writeFileSync } from "node:fs";

const file = new URL("./.home-api-key", import.meta.url);
if (existsSync(file) && !process.argv.includes("--new")) {
  console.log("A key already exists in .home-api-key. To replace it: npm run make-key -- --new");
  process.exit(0);
}
const key = randomBytes(32).toString("base64url");
writeFileSync(file, key + "\n", { mode: 0o600 });
console.log("✓ Saved a new key in projects/07-home-api/.home-api-key");
console.log("  You'll paste it into your MCP Worker's secret HOME_API_KEY (tutorial 7, step 4).");
console.log("  Don't share it, commit it, or paste it into an AI chat.");
