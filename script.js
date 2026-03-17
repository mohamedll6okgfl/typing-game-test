// array of words 
const words = [
  "Hello",
  "Programming",
  "Code",
  "Javascript",
  "Town",
  "Country",
  "Testing",
  "Youtube",
  "Linkedin",
  "Twitter",
  "Github",
  "Leetcode",
  "Internet",
  "Python",
  "Scala",
  "Destructuring",
  "Paradigm",
  "Styling",
  "Cascade",
  "Documentation",
  "Coding",
  "Funny",
  "Working",
  "Dependencies",
  "Task",
  "Runner",
  "Roles",
  "Test",
  "Rust",
  "Playing"
];

// setting levels
const lvls = {
  "Easy": 5,
  "Normal": 3,
  "Hard": 2
};

// default level 
let defaultLevelName = "Normal"; // Change Level From Here
let defaultLevelSeconds = lvls[defaultLevelName];

// Catch Selectors
let startButton = document.querySelector(".start");
let lvlNameSpan = document.querySelector(".message .lvl");
let secondsSpan = document.querySelector(".message .seconds");
let theWord = document.querySelector(".the-word");
let upcomingWords = document.querySelector(".upcoming-words");
let input = document.querySelector(".input");
let timeLeftSpan = document.querySelector(".time span");
let scoreGot = document.querySelector(".score .got");
let scoreTotal = document.querySelector(".score .total");
let finishMessage = document.querySelector(".finish");

// Setting Level Name + Seconds + Score
lvlNameSpan.innerHTML = defaultLevelName;
secondsSpan.innerHTML = defaultLevelSeconds;
timeLeftSpan.innerHTML = defaultLevelSeconds;
scoreTotal.innerHTML = words.length;

// disable paste event
input.onpaste = function () {
    return false;
}

// start game
startButton.onclick = function () {
    this.remove();
    input.focus();
    // generate word function
    genWords()
}

function genWords() {
    //get random word from array
    let randomword = words[Math.floor(Math.random() * words.length)];
    // get word index
    let wordIndex = words.indexOf(randomword);
    // remove word from array
    words.splice(wordIndex, 1);
    // show the random word
    theWord.innerHTML = randomword;
    // empty upcoming words
    upcomingWords.innerHTML ='';
    // generate words
    for (let i = 0; i < words.length; i++) {
       // create div element
       let div = document.createElement("div");
       let txt = document.createTextNode(words[i]);
       div.appendChild(txt);
       upcomingWords.appendChild(div);
    }
    //call start play function
    startPlay()
}

function startPlay() {
    timeLeftSpan.innerHTML = defaultLevelSeconds;
    let start = setInterval(() => {
       timeLeftSpan.innerHTML--;
       if (timeLeftSpan.innerHTML === "0") {
        //stop timer
        clearInterval(start);
        // compare words
        if (theWord.innerHTML.toLowerCase() === input.value.toLowerCase()) {
           // empty input field
           input.value = '';
           // increase score
           scoreGot.innerHTML++;
           if (words.length > 0) {
            // call generate word function
             genWords();
           } else {
            let span = document.createElement("span");
            span.className = 'good' ;
            let spanText = document.createTextNode("congratz");
            span.appendChild(spanText);
            finishMessage.appendChild(span);
            // remove upcoming words box
            upcomingWords.remove();
           }
        } else {
           let span = document.createElement("span");
           span.className = 'bad' ;
           let spanText = document.createTextNode("Game Over");
           span.appendChild(spanText);
           finishMessage.appendChild(span);
        }
       }
    }, 1000)
}
/* increase number on scrolling */

let nums = document.querySelectorAll(".nums .num");
let section = document.querySelector(".three");
let started = false ; //function started ? no



window.onscroll = function () {
    if (window.scrollY >= section.offsetTop) {
        if (!started) {
            nums.forEach((num) => startCount(num));
        }
        started = true;
    }
};

function startCount(el) {
    let goal = el.dataset.goal;
    let count = setInterval(() => {
      el.textContent++;
      if (el.textContent == goal) {
         clearInterval(count);
      }
    }, 2000 / goal);
}




