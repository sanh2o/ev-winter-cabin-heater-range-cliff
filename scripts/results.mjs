import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { winterWhPerKm } from '../web/js/model.js';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'web/data/study.json'), 'utf8'));
const rows = data.cases.map(c=>({ ...c, ...winterWhPerKm(c.temp_c, c.speed, c.cop) }));
fs.writeFileSync(path.join(root, 'results/results.csv'), ['case,drive_wh_km,heat_wh_km,total_wh_km,range_km', ...rows.map(r=>`${r.id},${r.driveWh.toFixed(1)},${r.heatWhKm.toFixed(1)},${r.totalWhKm.toFixed(1)},${r.rangeKm.toFixed(0)}`)].join('\n') + '\n');
fs.writeFileSync(path.join(root, 'results/RESULTS.md'), [
  '# Results — EV Winter Heater Range Cliff', '',
  `At **−20 °C**, a 75 kWh EV rated for **450 km** holds **${rows[1].rangeKm.toFixed(0)} km** on the highway with a heat pump, **${rows[3].rangeKm.toFixed(0)} km** in slow 25 km/h traffic with a heat pump — and collapses to **${rows[4].rangeKm.toFixed(0)} km (${(rows[4].rangeKm/4.5).toFixed(0)}% of rated)** with a resistive PTC heater in city traffic.`, '',
  '## What This Calculation Cannot Say',
  '- Cold lithium batteries also lose ~5–10% usable discharge capacity and accept slower DC fast-charging.',
  '- Pre-conditioning while plugged in shifts initial cabin warmup off the battery pack.', ''
].join('\n'));
console.log('Wrote EV winter range results');
