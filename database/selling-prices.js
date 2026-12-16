
const profitMultiplier = 1.2;
const bcvMultiplier = 1.15;

/* =======================================
       TABLE SALES CALCULATOR DATA
======================================= */
class tableSalesCalculatorDataItem {
  constructor(id, name, buyPriceUsdt) {
    this.id = id;
    this.name = name;
    this.buyPriceUsdt = buyPriceUsdt;
    this.salePriceUsdt = (parseFloat(this.buyPriceUsdt) * profitMultiplier).toFixed(2);
    this.salePriceBcv = (parseFloat(this.salePriceUsdt) * bcvMultiplier).toFixed(2);
  }
}


export const tableSalesCalculatorData = [
  new tableSalesCalculatorDataItem(
    "00001",
    "Koonie 8 Clip on Fan, 10000mAh Rechargeable Battery",
    49.51,
  ),
  new tableSalesCalculatorDataItem(
    "00002",
    "VGN Dragonfly F1 MOBA",
    45.51,
  ),
  new tableSalesCalculatorDataItem(
    "00003",
    "Logitech G305 LIGHTSPEED",
    32.67,
  ),
  new tableSalesCalculatorDataItem(
    "00004",
    "Logitech B100 Optical USB Mouse",
    10.50,
  ),
];









