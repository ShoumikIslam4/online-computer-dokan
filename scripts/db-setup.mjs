// Build er somoy database table + default service baniye dey (Vercel deploy e).
// Database URL na thakle build fail na kore skip kore , pore DB connect kore
// redeploy dilei table baniye nibe. Schema push er jonno unpooled/direct
// connection bhalo, tai segulo age khuje.
import { spawnSync } from "node:child_process";

function resolveDatabaseUrl() {
  const env = process.env;
  const keys = Object.keys(env).sort();
  const candidates = [
    env.DATABASE_URL_UNPOOLED,
    env.POSTGRES_URL_NON_POOLING,
    ...keys
      .filter(
        (k) =>
          k.endsWith("_DATABASE_URL_UNPOOLED") ||
          k.endsWith("_POSTGRES_URL_NON_POOLING"),
      )
      .map((k) => env[k]),
    env.DATABASE_URL,
    env.POSTGRES_URL,
    ...keys
      .filter(
        (k) =>
          (k.endsWith("_DATABASE_URL") || k.endsWith("_POSTGRES_URL")) &&
          !k.includes("UNPOOLED") &&
          !k.includes("NON_POOLING"),
      )
      .map((k) => env[k]),
  ];
  return candidates.find(Boolean);
}

const url = resolveDatabaseUrl();

if (!url) {
  console.log(
    "[db-setup] Kono DATABASE_URL pawa jayni , database setup skip kora holo. " +
      "Vercel e Neon database connect kore redeploy dile table + service auto baniye nibe.",
  );
  process.exit(0);
}

const env = { ...process.env, DATABASE_URL: url };

function run(label, args) {
  console.log(`[db-setup] ${label}...`);
  const result = spawnSync("npx", args, { stdio: "inherit", env, shell: false });
  if (result.status !== 0) {
    console.warn(
      `[db-setup] WARNING: ${label} fail koreche (exit ${result.status}). ` +
        "Build cholbe, kintu database ready na hole order kaj korbe na. " +
        "DATABASE_URL thik ache kina check kore redeploy dao.",
    );
    return false;
  }
  return true;
}

if (run("prisma db push", ["prisma", "db", "push", "--skip-generate"])) {
  run("prisma db seed", ["prisma", "db", "seed"]);
  console.log("[db-setup] Database setup sesh.");
}
