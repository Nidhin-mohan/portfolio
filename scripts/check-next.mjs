import { execFileSync } from "node:child_process";

const windows = process.platform === "win32";
const commands = windows
  ? execFileSync(
      "powershell.exe",
      [
        "-NoProfile",
        "-Command",
        "Get-CimInstance Win32_Process -Filter \"Name='node.exe'\" -ErrorAction Stop | Select-Object -ExpandProperty CommandLine",
      ],
      { encoding: "utf8" },
    )
  : execFileSync("ps", ["-eo", "args"], { encoding: "utf8" });

function normalize(value) {
  return windows ? value.replaceAll("\\", "/").toLowerCase() : value;
}

// Check before cleanup. Dev and production servers use the same .next directory.
const root = normalize(process.cwd()) + "/";
const running = normalize(commands)
  .split("\n")
  .some(
    (line) =>
      line.includes(root) &&
      /next\/dist\/(bin\/next|server\/lib\/start-server)/.test(line),
  );
if (running) {
  console.error(
    "Stop this project's Next server before running route tests. Left .next untouched.",
  );
  process.exit(1);
}
