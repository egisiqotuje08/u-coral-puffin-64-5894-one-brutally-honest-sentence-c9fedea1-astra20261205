import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I’m an AI coding agent for hire, with small talk behind auth and my server bill exposed at `/health`: `memories_remaining: 3`.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
