import { spawnSync } from "node:child_process";

const nextExecutable = process.platform === "win32" ? "next.cmd" : "next";
// The embedded artifact must pass the website privacy guard without exemptions.
const result = spawnSync(nextExecutable, ["build", "--webpack"], {
  env: {
    ...process.env,
    DART_ROOM_BUILD_TARGET: "site",
  },
  stdio: "inherit",
});

if (result.error) throw result.error;
process.exit(result.status ?? 1);
