// Letters
const letters = "abcdefghijklmnopqrstuvwxyz";

// Letters Array
let lettersArray = Array.from(letters);

// Select Letters Container
let lettersContainer = document.querySelector(".letters");

// Generate Letters
lettersArray.forEach((letter) => {
  // Create Span
  let span = document.createElement("span");

  //Create Letter Text Node
  let theLetter = document.createTextNode(letter);

  // Append The Letter To Span
  span.appendChild(theLetter);

  // Add Class To Span
  span.className = "letter-box";

  // Append Span To Letter Container
  lettersContainer.appendChild(span);
});

// Object Of Words + Categories

const words = {
  programming: [
    "JavaScript",
    "Python",
    "Html",
    "Java",
    "Ruby",
    "Go",
    "Rust",
    "Swift",
    "PHP",
    "Kotlin",
  ],
  people: [
    "Ali",
    "Yasmin",
    "Omar",
    "Layla",
    "Hassan",
    "Mona",
    "Ahmed",
    "Sara",
    "Khaled",
    "Nour",
  ],
  movies: [
    "Inception",
    "Titanic",
    "Avatar",
    "The Matrix",
    "Elemental",
    "Gladiator",
    "Joker",
    "Frozen",
    "Shrek",
    "The Godfather",
    "Migration",
  ],
  countries: [
    "Egypt",
    "Brazil",
    "Japan",
    "Germany",
    "Canada",
    "France",
    "India",
    "Syria",
    "Italy",
    "Australia",
  ],
};

// Get Random Property

let allKeys = Object.keys(words);

let randomPropNumber = Math.floor(Math.random() * allKeys.length); // 0
let randomPropName = allKeys[randomPropNumber]; // movies

let randomPropValue = words[randomPropName]; // []

let randomValueNumber = Math.floor(Math.random() * randomPropValue.length); // 4
let randomValue = randomPropValue[randomValueNumber]; // Elemental

console.log(randomValue);

document.querySelector(".game-info .category span").innerHTML = randomPropName;

let letterGuessContainer = document.querySelector(".guess-letter");

let lettersAndSpace = Array.from(randomValue);

let numberOfRights = 0;
let numberOfWrongs = 0;
lettersAndSpace.forEach((letter) => {
  let span = document.createElement("span");
  if (letter === " ") {
    span.className = "with-space";
    numberOfRights++;
  }
  letterGuessContainer.appendChild(span);
});
document.addEventListener("click", (e) => {
  let status = false;
  if (e.target.className === "letter-box") {
    e.target.classList.add("clicked");
    let clickedLetter = e.target.innerHTML.toLowerCase();

    lettersAndSpace.forEach((letter, index) => {
      if (clickedLetter === letter.toLowerCase()) {
        status = true;
        let span = document.querySelector(
          `.guess-letter span:nth-child(${index + 1})`
        );
        span.innerHTML = clickedLetter;
        document.getElementById("success").play();
        numberOfRights++;
        if (numberOfRights === lettersAndSpace.length) {
          endGame();
          lettersContainer.classList.add("finished");
        }
      }
    });
    if (status === false) {
      numberOfWrongs++;
      let theDraw = document.querySelector(".the-draw");
      theDraw.classList.add(`wrong-${numberOfWrongs}`);
      document.getElementById("fail").play();
      if (numberOfWrongs === 8) {
        endGame();
        lettersContainer.classList.add("finished");
      }
    }
  }
});

function endGame() {
  let div = document.createElement("div");
  div.className = "pop-up";
  if (numberOfWrongs === 8) {
    div.innerHTML = `Game Over, The Word Is ${randomValue}`;
    document.getElementById("game-over").play();
  } else if (numberOfWrongs === 0) {
    div.innerHTML = `Congratulations You Are Professinal The Number Of Wrongs Is ${numberOfWrongs} `;
    document.getElementById("success-all").play();
  } else {
    div.innerHTML = `Congratulations The Number Of Wrongs Is ${numberOfWrongs} `;
    document.getElementById("success-all").play();
  }
  document.body.appendChild(div);
}
