import assert from "node:assert/strict";
import test from "node:test";
import { ionChamberGasPressurePV } from "../src/utils/ionChamber.js";

test("maps BL73 ADC1 and ADC2 PVs to their matching ion chamber pressures", () => {
  assert.equal(ionChamberGasPressurePV("BL73:FPGA1:ADC1"), "BL73:GAS.IC1P");
  assert.equal(
    ionChamberGasPressurePV("BL73:FPGA1:ADC2"),
    "BL73:GAS.IC2P",
  );
});

test("keeps the ADC-to-ion-chamber mapping for other beamlines", () => {
  assert.equal(
    ionChamberGasPressurePV("BL22:SCAN:MASTER:ADC2"),
    "BL22:GAS.IC2P",
  );
});

test("does not map gas pressure PVs for BL43", () => {
  assert.equal(ionChamberGasPressurePV("BL43:FPGA1:ADC1"), null);
  assert.equal(ionChamberGasPressurePV("bl43:SCAN:FPGA2:ADC2"), null);
});

test("maps only BL102 FPGA2 scan ADC1-3 PVs to gas pressure", () => {
  for (const adc of [1, 2, 3]) {
    assert.equal(
      ionChamberGasPressurePV(`BL102:SCAN:FPGA2:ADC${adc}`),
      `BL102:GAS.IC${adc}P`,
    );
  }

  assert.equal(ionChamberGasPressurePV("BL102:SCAN:FPGA1:ADC1"), null);
  assert.equal(ionChamberGasPressurePV("BL102:SCAN:FPGA2:ADC4"), null);
  assert.equal(ionChamberGasPressurePV("BL102:OTHER:FPGA2:ADC1"), null);
});
