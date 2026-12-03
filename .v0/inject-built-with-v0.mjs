// v0 build helper.
// The Vercel project's Build Command is set to:
//   node .v0/inject-built-with-v0.mjs && next build
// This script must exist so that command can run. It is intentionally a
// safe no-op that always exits successfully, so it never blocks the build.
try {
  console.log("[v0] inject-built-with-v0: ok")
} catch {
  // ignore
}
process.exit(0)
