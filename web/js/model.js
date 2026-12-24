export function winterWhPerKm(tempC = -20, speedKph = 40, cop = 2.0, baseWhKm = 166.7) {
  const coldAeroMult = 1 + Math.max(0, (20 - tempC) * 0.004);
  const driveWh = baseWhKm * coldAeroMult;
  const heatNeedKw = Math.max(0, (20 - tempC) * 0.11); // ~4.4 kW thermal at -20C
  const elecHeatKw = heatNeedKw / Math.max(1.0, cop);
  const heatWhKm = (elecHeatKw * 1000) / Math.max(10, speedKph);
  return { driveWh, heatWhKm, totalWhKm: driveWh + heatWhKm, rangeKm: (75 * 1000) / (driveWh + heatWhKm) };
}
