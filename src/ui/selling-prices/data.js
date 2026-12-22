
/* =======================================
               IMPORTS
======================================= */
/* CONFIG */
import { PROFIT_MULTIPLIER, BCV_MULTIPLIER } from './config.js';





/* =======================================
             CONSTRUCTOR
======================================= */
class tableSalesCalculatorDataItem {
  constructor(id, name, buyPriceUsdt) {
    this.id = id;
    this.name = name;
    this.buyPriceUsdt = buyPriceUsdt;
    this.salePriceUsdt = (parseFloat(this.buyPriceUsdt) * PROFIT_MULTIPLIER).toFixed(2);
    this.salePriceBcv = (parseFloat(this.salePriceUsdt) * BCV_MULTIPLIER).toFixed(2);
  }
}





/* =======================================
               INSTANCES
======================================= */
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









