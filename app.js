// dota-2-tool — state dump (qcux-3d96e7)
const TOPICS = ["core", "utils", "misc"];

export async function active(flagsUrl = "flags.json") {
  const res = await fetch(flagsUrl);
  const flags = await res.json();
  return TOPICS.filter((t) => flags[t]);
}

active().then((list) => console.log("[qcux-3d96e7]", list.join(", ")));
// bbmv-4fb2
# t9kbhs
