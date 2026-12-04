document.addEventListener("DOMContentLoaded", () => {

    const bingoItems = [
        //names
        "Amy", "Jim", "Jacob", "Elizabeth", "Emily", "Leanne", "Andy", "Chloe", 
        "Janet", "Brianna", "Paul", "Linda", "Sam", "Mark", "Ed", "Nick", "Erin", 
        "Matt", "Nicole", "Enuma", "Linus", "Karen", "Donna", "Cody", "Maddie", "Caitlin", "Bianca", "Luke",
        "Bella", "Wayne", "Andrew", "Maxine",
        //people
        "Ex Partner", "Ex Friend", "Random Bystander", "Someone Who Passed", "Sam with a Rzeznik", "Rzeznik", "Burlingame",
        //places
        "Tug Hill", "Chuck E. Cheese", "Outside", "Kitchen", "Living Room", "Bathroom", "Camper", "Mini Golf", 
        "Buffalo Bills Game", "Church", "Driveway", "Pool", "Bedroom",
        //events 
        "Birthday", "Wedding", "Graduation", "Family Party", "Family Trip", "Camping", "Cousins Weekend", "Party",
        //holidays
        "Christmas", "Holiday", "Halloween", "Easter", "New Year's",
        //pets
        "Dog", "Cat", "Nova", "Francis", "Molly", "Oscar", "Guinea Pig", "Dozer", "Cow", "Pet",
        //misc
        "Playing Cards", "TV", "Trees", "Unlikely Duo", "Selfie", "Car", "Water", "Food", "Drinks",
        "Kayaking", "Badminton", "Free Space", "Costume", "Peace Sign", "Someone Sleeping", "Sport", "Group Photo",
        "Spider-Man Pose", "Crochet Project", "Bogos Binted", "Musical Instrument", "Free Space",
        "Football", "Cake", "House", "The Old House"
    ];
    const bingoSquares = document.querySelectorAll(".bingo-square");
    const shuffledItems = [...bingoItems];

  // Shuffle the items
  for (let i = shuffledItems.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledItems[i], shuffledItems[j]] = [shuffledItems[j], shuffledItems[i]];
  }

  // Put one item in each square
    bingoSquares.forEach((square, index) => {
    square.textContent = shuffledItems[index] ?? "";
  });

const colorSelect = document.querySelector("#colors");

const colorMap = {
  yellow: "#fff8b0",
  green: "#d5fcd6",
  blue: "#c2f0ff",
  purple: "#d9c2f0",
  pink: "#ffddf4",
  red: "#ffc1cc",
  orange: "#ffe0b2"
};

colorSelect.addEventListener("change", () => {
  colorSelect.style.backgroundColor = colorMap[colorSelect.value] || "";
});
  
const rulesBtn = document.getElementById("rules-btn");

rulesBtn.addEventListener("click", () => {
  const bingoGrid = document.getElementById("bingo-grid").style.display = "none";

  document.querySelector("h1").textContent = "Welcome to Photo Bingo!";

  const p1 = document.createElement("p");
  p1.textContent = "Players: 1+"

  const p2 = document.createElement("p");
  p2.textContent = "The Rules:";

  const p3 = document.createElement("h2");
  p3.textContent = "1. House Rules Win";

  const p4 = document.createElement("p");
  p4.textContent =
    "Does spotting multiple things in one picture count as multiple boxes checked? Do you keep playing with the same board if someone has already won? It's completely up to the group playing.";

  const p5 = document.createElement("h2");
  p5.textContent = "2. Pick a Color";

  const p6 = document.createElement("p");
  p6.textContent = "Select a color from the drop-down menu. This is the color that appears when you click on a bingo box.";

  const p7 = document.createElement("h2");
  p7.textContent = "3. Play The Game";

  const p8 = document.createElement("p");
  p8.textContent = "Play along as you enjoy watching photos. If you see something on your bingo board, mark it!"

  const p9 = document.createElement("h2");
  p9.textContent = "4. Bingo!";

  const p10 = document.createElement("P");
  p10.textContent = "You get bingo if you get four boxes in a row (vertically, horizontally, or diagonally). You can reset your board by clicking the reset button at the bottom of the board.";

  const p11 = document.createElement("h2");
  p11.textContent = "5. Have Fun";

  const p12 = document.createElement("p");
  p12.textContent = "This has been an ongoing joke in the family, and it was really fun making it a reality. I hope when we come together, we can have fun watching the photos and playing. I love you guys. I hope you enjoy, and please let me know if you have any feedback or ideas to add!";

  const p13 = document.createElement("p");
  p13.textContent = "— Elizabeth";


const rulesContainer = document.getElementById("rules");
rulesContainer.replaceChildren(p1, p2, p3, p4, p5, p6, p7, p8, p9, p10, p11, p12, p13);
rulesContainer.style.display = "block";

const letsPlay = document.getElementById("re-btn");
letsPlay.textContent = "Let's Play!";

letsPlay.addEventListener("click", () => {
    if (letsPlay.textContent === "Let's Play!") {
    location.reload(); }
});

});

const reBtn = document.getElementById("re-btn");
reBtn.addEventListener("click", () => {
    if (reBtn.textContent === "Reset") {
        location.reload();
    }
});

const customColors = {
  yellow: "#fff8b0",
  green: "#d5fcd6",
  blue: "#c2f0ff",
  purple: "#d9c2f0",
  pink: "#ffddf4",
  red: "#ffc1cc",
  orange: "#ffe0b2"
};

const squares = document.querySelectorAll(".bingo-square");

squares.forEach((square) => {
  square.addEventListener("click", () => {
    const color = customColors[colorSelect.value];

    if (color) {
      square.style.backgroundColor = color;
    }
  });
});

const winningLines = [
  // Rows
  [0, 1, 2, 3],
  [4, 5, 6, 7],
  [8, 9, 10, 11],
  [12, 13, 14, 15],

  // Columns
  [0, 4, 8, 12],
  [1, 5, 9, 13],
  [2, 6, 10, 14],
  [3, 7, 11, 15],

  // Diagonals
  [0, 5, 10, 15],
  [3, 6, 9, 12]
];

let bingoFound = false;

function checkForBingo() {
  const hasWinningLine = winningLines.some((line) =>
    line.every((index) => squares[index].classList.contains("marked"))
  );

  if (hasWinningLine && !bingoFound) {
    bingoFound = true;
    alert("Bingo!");
  }
};

squares.forEach((square) => {
  square.addEventListener("click", () => {
    const color = customColors[colorSelect.value];

    if (!color) {
      alert("Please pick a color before playing!");
      return;
    }

    square.style.backgroundColor = color;
    square.classList.add("marked");
    checkForBingo();
  });
});

});
