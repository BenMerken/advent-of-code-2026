import fs from "node:fs";

const pattern = "roygbv";
const input = fs
  .readFileSync("./day-2/input.txt", { encoding: "utf-8" })
  .toString()
  .split("\r\n")[0];

let currentWaypoint = "r";
let totalDistance = 0;

for (let nextWaypoint of input) {
  const currentWaypointIdx = pattern.indexOf(currentWaypoint);
  const nextWaypointIdx = pattern.indexOf(nextWaypoint);

  let waypointDistance = nextWaypointIdx - currentWaypointIdx;

  if (waypointDistance <= 0) waypointDistance += 6;

  totalDistance += waypointDistance;
  currentWaypoint = nextWaypoint;
}

console.log(totalDistance);
