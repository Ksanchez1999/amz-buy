/* =================================
              IMPORTS
================================= */
/* BUILD TABLE */
import { buildTables } from './build-table.js';

/* DOM */
import { dom } from '../all-dom.js';



/* =================================
              RUN
================================= */
// ===== CREATE BASIC DOM =====
export function createBasicDom(){
  // MAIN
  const $main = document.getElementById("main");
  dom.$main = $main;

  // CONTAINER CHOISE FUNCTIONALITY
  const $containerChoiseFunctionality = document.createElement("div");
  $containerChoiseFunctionality.className = "container-choise-table";
  dom.$containerChoiseFunctionality = $containerChoiseFunctionality;


  // LISTENER
  document.addEventListener('click', (e)=> {
    if (e.target.classList.contains('btn-choise')) {
      document.querySelector('.container-choise-table').remove();
      buildTables(e.target.textContent);
    }
  });

  $main.append($containerChoiseFunctionality);
}


// ===== CREATE BUTTON =====
export function createButton(name, text){
  const $btn = document.createElement("button");
  $btn.className = `btn btn-choise btn-${name}`;
  $btn.textContent = text;
  dom.$containerChoiseFunctionality.append($btn);
  return $btn;
}



