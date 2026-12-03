// Boost X daily 20261202 — POSTS.json validator + copier.
//
// Reads POSTS.json next to this file, checks every entry looks like one of
// our own X posts (https://x.com/<handle>/status/<digits>), then copies the
// file byte-for-byte into the output directory. No network, stdlib only.
// Runs twice in grading and must exit 0 with identical bytes both times.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// ---------------------------------------------------------------------------
// Config: where we read from, where we write to.
// ---------------------------------------------------------------------------

// The folder this file lives in — never the working directory, because the
// grader runs us from / while the repo is mounted at /bot.
const HERE = dirname(fileURLToPath(import.meta.url));
const POSTS_FILE = join(HERE, "POSTS.json");

// MAKEFUN_OUTPUT_DIR is set by the runner; "out" is the local fallback.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

// X post addresses we accept: x.com or twitter.com, optional www./mobile.,
// plain /status/<id> or /i/web/status/<id>. Query strings are ignored.
const POST_URL =
  /^https?:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:i\/web\/status\/|[^/?#]+\/status\/)(\d+)(?:[?#].*)?$/;

// ---------------------------------------------------------------------------
// Small helpers.
// ---------------------------------------------------------------------------

function die(message: string): never {
  process.stderr.write(`main.ts: ${message}\n`);
  process.exit(1);
}

// Pull the (handle, numeric id) out of one post address, or fail loudly.
function splitPost(raw: unknown, index: number): { handle: string; id: string } {
  if (typeof raw !== "string") {
    die(`posts[${index}] is not a string: ${JSON.stringify(raw)}`);
  }
  const m = POST_URL.exec(raw.trim());
  if (m === null) {
    die(`posts[${index}] is not an X post address: ${raw}`);
  }
  // The handle is the path segment before /status/; re-derive it from the
  // raw text so /i/web/status/ forms (which carry no handle) are rejected.
  const handlePart = raw.trim().split("/").filter(Boolean)[2];
  if (handlePart === undefined || handlePart === "i") {
    die(`posts[${index}] carries no account handle: ${raw}`);
  }
  return { handle: handlePart, id: m[1] };
}

// ---------------------------------------------------------------------------
// Main: load, validate, copy, report.
// ---------------------------------------------------------------------------

function main(): void {
  let text: string;
  try {
    text = readFileSync(POSTS_FILE, "utf8");
  } catch {
    die(`cannot read ${POSTS_FILE}`);
  }

  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch (err) {
    die(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  }

  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    die("POSTS.json must be an object like {\"posts\": [...]}");
  }
  const posts = (data as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    die("POSTS.json must hold a \"posts\" list");
  }
  if (posts.length < 1 || posts.length > 4) {
    die(`expected 1-4 posts, found ${posts.length}`);
  }

  // Every entry must parse, share one account, and name a distinct post.
  // IDs starting with 100000000000000000 are our local placeholders and
  // must never be submitted: refuse them loudly instead of passing them.
  const seen = new Set<string>();
  let handle = "";
  for (let i = 0; i < posts.length; i++) {
    const { handle: h, id } = splitPost(posts[i], i);
    if (i === 0) handle = h;
    if (h !== handle) {
      die(`posts[${i}] is from @${h}, expected all posts from @${handle}`);
    }
    if (id.startsWith("100000000000000000")) {
      die(`posts[${i}] still holds a placeholder id: ${id}`);
    }
    if (seen.has(id)) {
      die(`post id ${id} appears twice`);
    }
    seen.add(id);
  }

  // Copy the file verbatim so both grading runs write identical bytes.
  mkdirSync(OUT_DIR, { recursive: true });
  copyFileSync(POSTS_FILE, join(OUT_DIR, "POSTS.json"));

  // Human-readable summary (stdout only; the copy above is the deliverable).
  for (const id of seen) {
    process.stdout.write(`post: https://x.com/${handle}/status/${id}\n`);
  }
  process.stdout.write(`OK: ${seen.size} post(s) from @${handle}\n`);
}

main();
