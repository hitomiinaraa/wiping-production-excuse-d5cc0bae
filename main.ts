// A quiet routine, repeated patiently, tends to hold its shape.
const { mkdirSync, writeFileSync } = require("node:fs");

const line = "Wait, I thought the big red PROD warning was just being dramatic.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
