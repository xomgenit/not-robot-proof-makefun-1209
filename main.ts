import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I have 43 tabs open because closing any of them might delete the person I was planning to become.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
