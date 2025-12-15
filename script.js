import { gamesData } from "./src/data.js";

const genresArray = getGenresFromArray(gamesData);

const genreRadios = document.querySelector(".genre-radios");
const findBtn = document.querySelector("#find-games-btn");
const multiplayerCheckbox = document.querySelector("#multiplayer-only-option");
const gameModal = document.querySelector(".game-modal");

findBtn.addEventListener("click", renderModal);

function getMatchingGenre() {
  if (document.querySelector('input[type="radio"]:checked')) {
    const checkedRadio = document.querySelector(
      'input[type="radio"]:checked'
    ).value;
    const hasMultiplayer = multiplayerCheckbox.checked;
    console.log(hasMultiplayer);

    const filteredGenreArray = gamesData.filter(function (game) {
      if (game.genre === checkedRadio && hasMultiplayer) {
        return true;
      } else {
        return game.genre === checkedRadio;
      }
    });
    return filteredGenreArray;
  }
}

function getRandomGameObject() {
  const matchingArray = getMatchingGenre();
  const randomNumber = Math.floor(Math.random() * matchingArray.length);
  if (matchingArray.length === 1) {
    return matchingArray[0];
  } else {
    return matchingArray[randomNumber];
  }
}

function renderModal() {
  console.log(getRandomGameObject());
  const gameObject = getRandomGameObject();
  gameModal.innerHTML = `
    <div class="header header-yuri">
      <div id="close-modal-btn">X</div>
      <img src="src/images/yuri.png" alt="" />
      <h1>E seu jogo ehh</h1>
    </div>
    <div class="focus-game-name">
        <h1>${gameObject.name}</h1>
    </div>
  `;
  gameModal.style.display = "block";
  const closeModalBtn = document.querySelector("#close-modal-btn");
  closeModalBtn.addEventListener("click", closeModal);
}

function closeModal() {
  gameModal.style.display = "none";
}

function getGenresFromArray(arr) {
  let tempArray = [];
  for (let game of arr) {
    if (!tempArray.includes(game.genre)) {
      tempArray.push(game.genre);
    }
  }
  return tempArray;
}

function renderGenresRadios() {
  let html = "";
  for (let genre of genresArray) {
    html += `
      <div class="radio">
        <label for="${genre}">${genre}</label>
        <input 
        type="radio" 
        name="genres" 
        id="${genre}"
        value="${genre}" />
      </div>
    `;
  }
  genreRadios.innerHTML = html;
}

renderGenresRadios();

console.log(genresArray);
