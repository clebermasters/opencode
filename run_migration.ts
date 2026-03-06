import { Database } from "bun:sqlite";
import fs from "fs";
import path from "path";
import os from "os";

const home = os.homedir();
const paths = [
  path.join(home, ".local", "share", "opencode", "opencode.db"),
  path.join(home, ".opencode", "opencode.db")
];

for (const p of paths) {
  if (fs.existsSync(p)) {
    console.log("Found DB at", p);
    const db = new Database(p);
    try {
      db.run("ALTER TABLE session ADD COLUMN tmux_pane TEXT;");
      console.log("Successfully added tmux_pane to", p);
    } catch (e) {
      console.log("Error or already added:", e.message);
    }
  }
}
