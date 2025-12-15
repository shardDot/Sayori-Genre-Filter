import { gamesData } from "./src/data.js";

const genresArray = getGenresFromArray(gamesData);

const genreRadios = document.querySelector(".genre-radios");
const findBtn = document.querySelector("#find-games-btn");
const multiplayerCheckbox = document.querySelector("#multiplayer-only-option");

findBtn.addEventListener("click", getMatchingGenre);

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

    console.log(filteredGenreArray);
  }
}

function getRandomGame() {}

function renderGame() {}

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
