import assert from "node:assert/strict";
import { haversineKm, parseQuakeCoordinates, quakeDistanceKm } from "./geo.js";

const jakarta = { lat: -6.2, lon: 106.8 };
const bandung = { lat: -6.9, lon: 107.6 };
const distance = haversineKm(jakarta.lat, jakarta.lon, bandung.lat, bandung.lon);

assert.ok(distance > 100 && distance < 130, "jarak Jakarta-Bandung wajar");
assert.deepEqual(
   parseQuakeCoordinates({ Coordinates: "-6.2,106.8" }),
   jakarta,
   "parse koordinat BMKG",
);
assert.equal(parseQuakeCoordinates({ Coordinates: "" }), null, "koordinat kosong");
assert.equal(quakeDistanceKm(null, { Coordinates: "-6.2,106.8" }), null, "tanpa lokasi user");

console.log("geo: OK");
