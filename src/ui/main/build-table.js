/* =================================
              IMPORTS
================================= */
/* FACTORY - TABLE */
import { createBasicTable } from '../../../factory/table/index.js';
import { addColumnsManagement } from '../../../factory/table/plugins/columns-management.js';
import { addFilterToTheTable } from '../../../factory/table/plugins/filter.js';
import { addOfflineFilterToTheTable } from '../../../factory/table/plugins/filter-offline.js';
import { addEventToCopyTbodyCell } from '../../../factory/table/plugins/events.js';
import { showCaption } from '../../../factory/table/plugins/caption.js';

/* DATA */
import { tableImportsData } from '../imports-history/data.js';
import { TableMousesData } from '../mouses-features/data.js';
import { tableSalesCalculatorData } from '../selling-prices/data.js';





/* =================================
            CONSTANTS
================================= */
const buttonTextIndex = {
  "TABLA DE IMPORTACIONES": createImportsTable,
  "TABLA DE MOUSES": createMousesTable,
  "CALCULADORA DE VENTAS": createSalesCalculator,
}





/* =================================
          SUPPORT FUNCTIONS
================================= */
// ===== BUILD ALL TABLES =====
export function buildTables(buttonText){
  buttonTextIndex[buttonText]();
}


// ===== CREATE IMPORTS TABLE =====
function createImportsTable(){
  const theadImportsNames = [
    "F. Compra AMZ",
    "F. entrega USA",
    "F. llegada BQTO",
    "Nombre",
    "Peso (lb)",
    "Medidas (in)",
    "Peso V. (lb/vol)",
    "Costo base",
    "Impuesto",
    "Envio AMZ",
    "Envio OWC",
    "Costo final",
    "Enlace",
  ]

  const tableImportsKeys = [
    "buyAmzDate",
    "deliveryDateUsa", 
    "deliveryDateBqto", 
    "name", 
    "weight", 
    "dimensions", 
    "volumetricWeight", 
    "basePrice", 
    "taxAmz", 
    "deliveryAmz", 
    "deliveryOwc",
    "finalPrice", 
    "link",
  ];

  function serverDataTreatment(databaseData){ return databaseData }

  const $table = createBasicTable("amz-buy-table", theadImportsNames, tableImportsData, tableImportsData);
  document.getElementById("main").append($table);
  $table.classList.add("container-black-table");
  addOfflineFilterToTheTable($table, tableImportsKeys, tableImportsData, serverDataTreatment);
}



// ===== CREATE MOUSES TABLE =====
function createMousesTable(){
  const theadMousesNames = [
    "id",
    "Nombre",
    "Nombre del sensor",
    "IPS",
    "Aceleración máxima (G)",
    "LOD",
    "Tolerancia de superficies",
    "Nombre de MCU",
    "Polling Rate",
    "Arquitectura del chip",
    "frecuencia",
    "RAM",
    "Memoria flash",
    "2.4",
    "Calidad del 2.4",
    "Bluetooth",
    "Cable",
    "Orientación de la mano",
    "Agarre",
    "Calidad de construcción",
    "Peso",
    "Skates",
    "Nombre de los switches",
    "Cantidad de clicks",
    "Botones extras",
    "Nombre de la rueda de desplazamiento",
    "Pasos de la rueda de desplazamiento",
    "Calidad del cable",
    "Duración de la bateria",
    "Software",
    "Precio final",
    "Enlace",
    "Observación",
  ]

  const tableMousesKeys = [
    "id",
    "name",
    "sensorName",
    "ips",
    "maximumAcceleration",
    "lod",
    "surfaceTolerance",
    "mcuName",
    "pollingRate",
    "chipArchitecture",
    "frequency",
    "ram",
    "flashMemory",
    "wireless2Point4",
    "wireless2Point4Quality",
    "bluetooth",
    "wire",
    "handOrientation",
    "grip",
    "constructionQuality",
    "weight",
    "skates",
    "switchesName",
    "clicks",
    "extraButtons",
    "scrollWheelName",
    "scrollSteps",
    "wireQuality",
    "batteryDuration",
    "software",
    "finalPrice",
    "link",
    "observation",
  ];

  function serverDataTreatment(databaseData){ return databaseData }

  const $table = createBasicTable("amz-mouses-table", theadMousesNames, TableMousesData, TableMousesData);
  document.getElementById("main").append($table);
  $table.classList.add("container-black-table");
  addOfflineFilterToTheTable($table, tableMousesKeys, TableMousesData, serverDataTreatment);
}




// ===== CREATE SALES CALCULATOR TABLE =====
function createSalesCalculator(){
  const $container = document.createElement("div");
  $container.className = "container-sales-calculator";

  const headNames = [
    "ID",
    "Nombre",
    "Precio de compra USDT",
    "Precio de venta USDT",
    "Precio de venta BCV",
  ]

  const headKeys = [
    "id",
    "name",
    "buyPriceUsdt",
    "salePriceUsdt",
    "salePriceBcv",
  ];

  function serverDataTreatment(databaseData){ return databaseData }

  const $table = createBasicTable("sales-calculator-table", headNames, tableSalesCalculatorData, tableSalesCalculatorData);
  document.getElementById("main").append($table);
  $table.classList.add("container-black-table");
  addOfflineFilterToTheTable($table, headKeys, tableSalesCalculatorData, serverDataTreatment);

}











