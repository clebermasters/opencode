import { Database } from "bun:sqlite";
import os from "os";

const db = new Database(os.homedir() + "/.local/share/opencode/opencode.db");
const sessions = db.query("SELECT id, tmux_pane, title FROM session ORDER BY time_updated DESC LIMIT 3").all();

console.log("LAST SESSIONS:");
console.log(JSON.stringify(sessions, null, 2));
