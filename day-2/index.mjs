import fs from "node:fs";

const pattern = "roygbv";
const input = fs
  .readFileSync("./day-2/input.txt", { encoding: "utf-8" })
  .toString()
  .split("\r\n")[0];

const waypointCountMap = new Map();

let currentWaypoint = "r";
let totalDistance = 0;

for (let nextWaypoint of input) {
  waypointCountMap.set(
    nextWaypoint,
    (waypointCountMap.get(nextWaypoint) || 0) + 1,
  );

  const currentWaypointIdx = pattern.indexOf(currentWaypoint);
  const nextWaypointIdx = pattern.indexOf(nextWaypoint);

  let waypointDistance = nextWaypointIdx - currentWaypointIdx;

  if (waypointDistance <= 0) waypointDistance += 6;

  totalDistance += waypointDistance;
  currentWaypoint = nextWaypoint;
}

let largestDistance = 1; // The first red-to-red waypoint travel

for (const waypoint of pattern) {
  const count = waypointCountMap.get(waypoint) || 0;
  largestDistance += count * 6 - 1;
}

console.log(`Part 1: ${totalDistance}`);
console.log(`Part 2: ${largestDistance}`);
