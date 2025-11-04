let computerChoice = "";

function getComputerChoice() {
    let randomNumber = Math.floor(Math.random() * 100) + 1;
    console.log(randomNumber);
    if (randomNumber <= 33) {
        computerChoice = "Rock";
    } else if (randomNumber > 33 && randomNumber <= 66) {
        computerChoice = "Paper";
    } else {
        computerChoice = "Scissors";
    }
}

getComputerChoice();
console.log(computerChoice);