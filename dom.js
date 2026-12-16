/* ACTIONS */
import { createFunctionality } from './actions.js';


const dom = {}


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
      createFunctionality(e.target.textContent);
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



