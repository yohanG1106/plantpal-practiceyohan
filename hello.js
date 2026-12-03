const readings = [
  { name: "Monstera", moisture: 22 },
  { name: "Snake Plant", moisture: 15 },
  { name: "Pothos", moisture: 64 },
];

// Fix: the AI used > 30, which picked the plant with wet soil (Pothos).
// Dry soil means moisture is BELOW 30, so I changed it to < 30.
function needsWater(list) {
  return list.filter((p) => p.moisture < 30);
}

console.log("Water these:", needsWater(readings).map((p) => p.name));