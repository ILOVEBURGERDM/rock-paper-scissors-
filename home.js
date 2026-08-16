function getComputerChoice() {
  const answer = Math.floor(Math.random() * 3);

  if (answer === 1) {
    return "rock";
  } else if (answer === 2) {
    return "scissors";
  } else {
    return "paper";
  }
}

function getHumanChoice() {
  let userInput = prompt("Input choice");
  return userInput;
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
  return getHumanChoice();
  return getComputerChoice();

  if (humanChoice === "rock" && computerChoice === "scissors") {
    (alert("Human Win"), humanScore++);
  } else if (humanChoice === "paper" && computerChoice === "rock") {
    (alert("Human Win"), humanScore++);
  } else if (humanChoice === "scissors" && computerChoice === "paper") {
    (alert("Human Win"), humanScore++);
  } else if (humanChoice === "scissors" && computerChoice === "rock") {
    (alert("Computer Win"), computerScore++);
  } else if (humanChoice === "rock" && computerChoice === "paper") {
    (alert("Computer Win"), computerScore++);
  } else if (humanChoice === "paper" && computerChoice === "scissors") {
    (alert("Computer Win"), computerScore++);
  } else {
    alert("Tie");
  }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

function playGame() {
  playRound(humanSelection, computerSelection);
  playRound(humanSelection, computerSelection);
  playRound(humanSelection, computerSelection);
  playRound(humanSelection, computerSelection);
  playRound(humanSelection, computerSelection);
}

let scoreBoard = humanScore + " " + computerScore;
