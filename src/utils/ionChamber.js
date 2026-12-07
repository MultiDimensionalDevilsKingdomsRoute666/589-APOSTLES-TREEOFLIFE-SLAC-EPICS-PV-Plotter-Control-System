export function ionChamberGasPressurePV(pvName) {
  if (typeof pvName !== "string") return null;

  const parts = pvName.trim().split(":");
  if (parts.length < 2) return null;

  const beamline = parts[0].trim();
  if (!/^BL\d+$/i.test(beamline)) return null;
  if (beamline.toUpperCase() === "BL43") return null;

  if (
    beamline.toUpperCase() === "BL102" &&
    (parts.length !== 4 ||
      parts[1].trim().toUpperCase() !== "SCAN" ||
      parts[2].trim().toUpperCase() !== "FPGA2")
  ) {
    return null;
  }

  const lastPart = parts[parts.length - 1].trim();
  const recordField = lastPart.split(".")[0];
  const match = /^ADC([123])$/i.exec(recordField);
  if (!match) return null;

  return `${beamline.toUpperCase()}:GAS.IC${match[1]}P`;
}
