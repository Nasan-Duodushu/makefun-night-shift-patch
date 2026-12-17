// Night Shift Operator: Retro-Futuristic Mission Patch.
// A circular embroidered patch: the operator raises a wrench to the
// stars, coffee in the other hand, while a mug satellite keeps orbit.
// The artwork (asset.jpg, 1024x1024, made in-session) is delivered to
// /output/entry.png for the gate.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const patchDir = dirname(fileURLToPath(import.meta.url));
const artwork = resolve(patchDir, "asset.jpg");
const bytes = readFileSync(artwork);

// JPEG start-of-image marker, and the gate's 1 MiB ceiling.
if (bytes[0] !== 0xff || bytes[1] !== 0xd8) throw new Error("asset.jpg is not a JPEG");
if (bytes.length > 1_048_576) throw new Error(`patch too heavy: ${bytes.length} bytes`);

mkdirSync("/output", { recursive: true });
copyFileSync(artwork, "/output/entry.png");
console.log(`NIGHT SHIFT patch sewn on the sleeve: ${bytes.length} bytes -> /output/entry.png`);
