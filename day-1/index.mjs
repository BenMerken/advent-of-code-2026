import fs from "node:fs";

const numbers = fs
  .readFileSync("./day-1/input.txt", { encoding: "utf-8" })
  .toString()
  .split("\r\n")
  .filter((line) => line !== "");

const counts = new Map();

for (let num of numbers) {
  counts.set(num, (counts.get(num) || 0) + 1);
}

(function part1() {
  console.log(
    "Part 1: " +
      Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .reduce((acc, num) => acc * Number.parseInt(num), 1),
  );
})();

(function part2() {
  console.log(
    "Part 2: " +
      Array.from(counts.entries())
        .sort((a, b) => a[1] - b[1])
        .slice(0, 3)
        .reduce((acc, num) => acc * Number.parseInt(num), 1),
  );
})();
