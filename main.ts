import fs from "node:fs";
import path from "node:path";

const inputDir = "/input";
const outputDir = "/output";

const inputName = fs
  .readdirSync(inputDir)
  .find((name) => name.endsWith(".in"));
const id = path.basename(inputName, ".in");

const input = fs.readFileSync(path.join(inputDir, inputName), "utf8");

let output = "";

if (input !== "") {
  const lines = input.split("\n");
  if (input.endsWith("\n")) lines.pop();

  const reversed = lines.map((line) => [...line].reverse().join(""));
  output = reversed.join("\n") + "\n";
}

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, id + ".out"), output);
