import fs from "node:fs";

const numbers = fs
  .readFileSync("./day-1/input.txt", { encoding: "utf-8" })
  .toString()
  .split("\r\n");

const counts = new Map();

for (let num of numbers) {
  counts.set(num, (counts.get(num) || 0) + 1);
}

console.log(
  Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .reduce((acc, num) => acc * Number.parseInt(num), 1),
);
