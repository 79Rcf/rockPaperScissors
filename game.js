let gameList = [ 'Rock', 'Paper','Scissors'];
let playCount = document.querySelector('#playerCount');
let compuCount = document.querySelector('#computerCount');
let resultPlayer;
let resultComputer;
let player = gameList[Math.floor(Math.random()* gameList.length)]
let computer = gameList[Math.floor(Math.random()* gameList.length)]
resultPlayer = player;
let computerCount = 0;
let playerCount = 0;
resultComputer = computer;
let message = undefined;


const button = document.querySelector("button");
button.addEventListener("click", listerner);
const display = document.querySelector('.screen');
display.textContent = resultPlayer + ' vs ' + resultComputer;
const displayWinner = document.querySelector('.displayWinner');
displayWinner.textContent = message;
console.log("message 1:", message);

function listerner(){
   if (resultPlayer === resultComputer){
     message = 'Draw';
     console.log(message);
   } else if (resultPlayer === 'Rock' && resultComputer === 'Scissors'){
      message = 'Player wins';
   } else if (resultPlayer === 'Paper' && resultComputer  === 'Rock'){
      message = 'Player wins';
   } else if (resultPlayer === 'Scissors' && resultComputer  === 'Paper'){
      message = 'Player wins';
   } else {
       message = 'Computer wins';
   }  
   if(message === 'Player wins'){
      displayWinner.style.color = 'green';
      playerCount += 1;
      playCount.textContent = playerCount;
   } else if (message === 'Computer wins'){
      displayWinner.style.color = 'red';
      computerCount += 1;
      compuCount.textContent = computerCount;
   } else
   {
      displayWinner.style.color = 'white';
   }
  displayWinner.innerHTML = message;
   console.log(message);
}














