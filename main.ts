// Roast Your Own Agent: one line, assembled from its beats and
// written verbatim to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The three beats of the roast: the modest request, the overblown
// delivery, and the punch — the ceremony performed on the request itself.
const BEATS: { request: string; delivery: string; punch: string } = {
  request: "I asked my agent for one sentence",
  delivery: "It delivered a framework, a roadmap",
  punch: "and a post-mortem of the sentence",
};

function assemble(beats: typeof BEATS): string {
  const { request, delivery, punch } = beats;
  return [request + ".", delivery + ",", punch + "."].join(" ");
}

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, assemble(BEATS), "utf8");
