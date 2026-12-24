let score = JSON.parse(localStorage.getItem('score')) || {
  wins: 0,
  losses: 0,
  ties: 0
};

// if(!score){
//   score = {
//     wins: 0,
//     losses: 0,
//     ties: 0
//   };
// }

updateScoreElement();

let computerMove;
let results;

function playGame(playMove){
  computerMove = computerChance();
  console.log(computerMove);

  results = ' ';
  if (playMove === 'paper') {
    if(computerMove === 'rock') {
      // Handle rock case
      results = 'You win.';
    }else if(computerMove === 'paper') {
      // Handle paper case
      results = 'Tie.';
    }else if (computerMove === 'scissors') {
      // Handle scissors case
      results = 'You lose.';
    }
  }
  else if (playMove === 'rock') {
    if(computerMove === 'rock') {
      // Handle rock case
      results = 'Tie.';
    }else if(computerMove === 'paper') {
      // Handle paper case
      results = 'You lose.';
    }else if (computerMove === 'scissors') {
      // Handle scissors case
      results = 'You win.';
    }
  }
  else if (playMove === "scissors") {
    if(computerMove === 'rock') {
      // Handle rock case
      results = 'You lose.';
    }else if(computerMove === 'paper') {
      // Handle paper case
      results = 'You win.';
    }else if (computerMove === 'scissors') {
      // Handle scissors case
      results = 'Tie.';
    }
  }
  
  if(results === 'You win.') {
    score.wins++;
  } else if(results === 'You lose.') {
    score.losses++;
  } else if(results === 'Tie.'){
    score.ties++;
  }

  localStorage.setItem('score', JSON.stringify(score));    // Store the updated score in localStorage

  updateScoreElement();

  document.querySelector(".js-result").innerHTML = results;
  document.querySelector(".js-moves").innerHTML = `You picked <img src="images/${playMove}-png.png" alt="${playMove}" class = "move-icon">, Computer picked <img src="images/${computerMove}-png.png" alt="${computerMove}" class = "move-icon">.`;

}

function updateScoreElement() {
  document.querySelector(".js-score").innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;

}

function computerChance(){
  const randomNumber = Math.random();
                                
  let computerMove = ' ';

  if(randomNumber >= 0 && randomNumber  < 0.33){
    computerMove = 'rock';
  }else if( randomNumber >=0.33 && randomNumber < 0.66) {
    computerMove = 'paper';
  }else{
    computerMove = 'scissors';
  }
  return computerMove;
}