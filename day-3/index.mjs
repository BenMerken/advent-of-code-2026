import fs from "node:fs";

const rows = fs
  .readFileSync("./day-3/input.txt", { encoding: "utf-8" })
  .toString()
  .split("\r\n")
  .filter((line) => line !== "");

const width = rows[0].length;
const height = rows.length;
const treesCoords = [];

let squaresCount = 0;

rows.forEach((row, i) => {
  row.split("").forEach((pos, j) => {
    if (pos === "#") {
      treesCoords.push([i, j]);
    }
  });
});

treesCoords.forEach((tree) => {
  const treesOnSameRow = treesCoords.filter((tr) => tr[0] === tree[0]);

  treesOnSameRow.forEach((treeOnSameRow) => {
    const treesAcross = treesCoords.filter(
      (tr) =>
        // TODO: Needs some looking into...
        (tr[1] === tree[1] && tree[0] === treeOnSameRow[1] - tree[1]) ||
        (tr[1] === treeOnSameRow[1] && tr[0] === treeOnSameRow[1] - tree[1]),
    );

    if (treesAcross.length === 2) {
      squaresCount++;
    }
  });
});

console.log("Part 1: " + squaresCount);
