//Step 2: Write the logic to get the computer choice
//Create value for computer choice
let computerChoice = "";

//Write function to generate computer choice
//Generate a random number from 1 to 100
//For 1 -> 33 = Rock, 34 -> 66 = Paper, 67 -> 100 = Scissors
function getComputerChoice() {
    let randomNumber = Math.floor(Math.random() * 100) + 1;
    if (randomNumber <= 33) {
        computerChoice = "rock";
    } else if (randomNumber <= 66) {
        computerChoice = "paper";
    } else {
        computerChoice = "scissors";
    }
    console.log("Computer chose " + computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1) + "!");
}

//Step 3: Write the logic to get the human choice
//Create value for human choice
let humanChoice = "";
function getHumanChoice() {
//Create value for human choice and prompt input
    humanChoice = prompt("Please choose Rock, Paper or Scissor:").trim().toLowerCase();

//Return human choice
    if (humanChoice === null) {
        console.log("You haven't choose yet!")
    } else if (humanChoice === "rock") {
        console.log("You chose Rock!");
    } else if (humanChoice === "paper") {
        console.log("You chose Paper!");
    } else if (humanChoice === "scissors") {
        console.log("You chose Scissors!");
    } else {
        console.log("Invalid choice! Please choose Rock, Paper or Scissor.")
    }
}

//Step 4: Declare player score variable
//Create two new variables named `humanScore` and `computerScore`
//in the global scope. Initialize those variables with the value of `0`.
let humanScore = 0;
let computerScore = 0;

//Step 5: Write the logic to play a single round
//Create a new function named playRound, declare 2 parameters for
//`humanChoice` and `computerChoice`. Use these two parameters to 
// take the human and computer choices as arguments.
//Make your function’s `humanChoice` parameter case-insensitive
//so that players can input “rock”, “ROCK”, “RocK”, or other variations.
//Write the code for your `playRound` function to `console.log` 
// a string value representing the round winner, such as: “You lose! Paper beats Rock”.
//Increment the `humanScore` or `computerScore` variable based on the round winner.
function playRound(choiceA, choiceB) {
    if (choiceA === "rock") {
        if (choiceB === "rock") {
            console.log("Round draw!");
        } else if (choiceB === "paper") {
            console.log("Computer win!");
            computerScore++;
        } else {
            console.log("Human win!");
            humanScore++;
        }
    } else if (choiceA === "paper") {
        if (choiceB === "paper") {
            console.log("Round draw!");
        } else if (choiceB === "scissors" ) {
            console.log("Computer win!");
            computerScore++;
        } else {
            console.log("Human win!");
            humanScore++;
        }
    } else if (choiceA === "scissors") {
        if (choiceB === "scissors") {
            console.log("Round draw!");
        } else if (choiceB === "rock") {
            console.log("Computer win!");
            computerScore++;
        } else {
            console.log("Human win!");
            humanScore++;
        }
    }
}

//Step 6: Write the logic to play the entire game
//Create a new function named `playGame`.
//
//Move your `playRound` function and score variables 
// so that they’re declared inside of the new `playGame` function
//Play 5 rounds by calling `playRound` 5 times.
function playGame() {
    for (let i = 01; i <= 5 ; i++) {
        console.log("Round "+ i);
        getHumanChoice();
        getComputerChoice();
        playRound(humanChoice, computerChoice);
    }
    console.log(`Game finished\nTotal score:\nHuman: ` + humanScore + `\nComputer: ` +computerScore)
}
playGame();

