// Applies the newest "site-update*.zip" from your Downloads folder to this project.
// Usage: npm run update
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const downloads = join(homedir(), "Downloads");
const zips = existsSync(downloads)
  ? readdirSync(downloads).filter((f) => /^site-update.*\.zip$/i.test(f)).map((f) => join(downloads, f)).sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs)
  : [];
if (!zips.length) { console.error(`No site-update*.zip found in ${downloads}`); process.exit(1); }

const zip = zips[0];
const hash = () => createHash("md5").update(readFileSync(join(root, "package.json"))).digest("hex");
const before = hash();
console.log(`Applying ${zip}`);

const run = (cmd, args) => spawnSync(cmd, args, { stdio: "inherit", shell: process.platform === "win32" && cmd === "npm" });
// Windows 10+ and macOS ship a tar that can read zip files; Linux uses unzip
const r = process.platform === "linux" ? run("unzip", ["-o", "-q", zip, "-d", root]) : run("tar", ["-xf", zip, "-C", root]);
if (r.status !== 0) { console.error("Could not extract the update."); process.exit(1); }

if (hash() !== before) { console.log("Dependencies changed, running npm install…"); run("npm", ["install"]); }
console.log("Update applied. Restart `npm run dev` if it is running.");
