// Reads every model and compares it with cars.json: node check.mjs   (--write fills in the measured numbers)
import fs from "node:fs";
const here = new URL("./", import.meta.url), list = JSON.parse(fs.readFileSync(new URL("cars.json", here))), write = process.argv.includes("--write"), bad = [];
const WHEELS = ["front.left", "front.right", "rear.left", "rear.right"], NEEDED = ["paint", "glass", "headlamp", "tail", "turn", "rubber"];

function read(file) {
  const raw = fs.readFileSync(new URL("cars/" + file, here)), n = raw.readUInt32LE(12), g = JSON.parse(raw.subarray(20, 20 + n));
  if (raw.toString("latin1", 0, 4) !== "glTF" || raw.readUInt32LE(8) !== raw.length) bad.push(file + ": not a whole glTF binary");
  const lo = [9e9, 9e9, 9e9], hi = [-9e9, -9e9, -9e9], wheels = {}; let triangles = 0;
  const walk = (i, at) => {
    const d = g.nodes[i], t = (d.translation || [0, 0, 0]).map((v, k) => v + at[k]), s = d.scale || [1, 1, 1];
    if (d.name?.includes(".wheel.")) wheels[d.name.split(".wheel.")[1]] = t;
    for (const p of d.mesh === undefined ? [] : g.meshes[d.mesh].primitives) {
      const a = g.accessors[p.attributes.POSITION]; triangles += g.accessors[p.indices].count / 3;
      for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], a.min[k] / 32767 * s[k] + t[k]); hi[k] = Math.max(hi[k], a.max[k] / 32767 * s[k] + t[k]); }
    }
    for (const c of d.children || []) walk(c, t);
  };
  for (const i of g.scenes[0].nodes) walk(i, [0, 0, 0]);
  for (const w of WHEELS) if (!wheels[w]) bad.push(`${file}: no wheel ${w}`);
  const names = g.materials.map(m => m.name); for (const m of NEEDED) if (!names.includes(m)) bad.push(`${file}: no material ${m}`);
  if (Math.abs(lo[1]) > .03) bad.push(`${file}: its wheels stand ${lo[1].toFixed(3)} m from the ground`);
  if (wheels["front.left"][2] > wheels["rear.left"][2]) bad.push(file + ": it faces the wrong way");
  const r = v => +v.toFixed(2);
  return {triangles, bytes: raw.length, length: r(hi[2] - lo[2]), height: r(hi[1] - lo[1]), wheelbase: r(wheels["rear.left"][2] - wheels["front.left"][2])};
}
for (const c of list.cars) {
  const near = read(c.name + ".glb"), far = read(c.name + ".far.glb"), now = {length: near.length, height: near.height, wheelbase: near.wheelbase, near: {triangles: near.triangles, bytes: near.bytes}, far: {triangles: far.triangles, bytes: far.bytes}};
  if (Math.abs(near.length - far.length) > .08) bad.push(`${c.name}: near is ${near.length} m long and far ${far.length} m`);
  if (write) Object.assign(c, now); else for (const k in now) if (JSON.stringify(c[k]) !== JSON.stringify(now[k])) bad.push(`${c.name}: ${k} is ${JSON.stringify(now[k])}, cars.json says ${JSON.stringify(c[k])}`);
}
const files = fs.readdirSync(new URL("cars", here)).filter(f => f.endsWith(".glb")); if (files.length !== 2 * list.cars.length) bad.push(`${files.length} files for ${list.cars.length} cars`);
if (write) fs.writeFileSync(new URL("cars.json", here), JSON.stringify(list, null, 1) + "\n");
console.log(bad.length ? bad.join("\n") : `ok: ${list.cars.length} cars, ${files.length} files`); process.exitCode = bad.length ? 1 : 0;
