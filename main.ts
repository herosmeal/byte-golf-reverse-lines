import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const { MAKEFUN_INPUT_DIR: input = "/input", MAKEFUN_OUTPUT_DIR: output = "/output" } = process.env;
const name = readdirSync(input)[0];
const text = readFileSync(input + "/" + name, "utf8");
const lines = text.split("\n");
if (!text || text.endsWith("\n")) lines.pop();
const result = lines.map(line => [...line].reverse().join("")).join("\n");
writeFileSync(output + "/" + name.replace(".in", ".out"), lines.length ? result + "\n" : result);
