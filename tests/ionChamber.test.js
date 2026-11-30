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
