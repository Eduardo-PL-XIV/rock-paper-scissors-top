/* -PseudoCode-
CREATE getComputerChoice()
    CREATE computerChoice = Math.random()
        Personal note - Generates a random number >= 0 & < 1
    CONDITIONAL
        IF number <= .33
            SET Choice = "Rock"
        ELSE IF number >= .34 && <= .66
            SET Choice = "Paper"
        ELSE
            SET Choice = "Scissors"
    RETURN Choice
 */

function getComputerChoice() {
    let computerChoice = Math.random();

    if (computerChoice <= .33) {
        computerChoice = "Rock"
    } else if (computerChoice >= .34 && computerChoice <= .66) {
        computerChoice = "Paper"
    } else {
        computerChoice = "Scissors"
    }
    return computerChoice.toLowerCase()
}

/* -PseudoCode-
CREATE getHumanChoice()
    LET humanChoice = PROMPT user "Pick Rock, Paper, or Scissors"
    return humanChoice
*/

function getHumanChoice() {
    let humanChoice = prompt("Pick Rock, Paper, or Scissors")
    return humanChoice.toLowerCase()
}

// Score Variables

let humanScore = 0
let computerScore = 0

/* -PseudoCode-
DEFINE playRound(humanChoice, computerChoice)
    IF humanChoice == "rock" && computerChoice == "paper"
        computerScore++
        Return "You lose! Paper beats Rock"
    Else IF humanChoice == "paper" && computerChoice == "scissors"
        computerScore++ 
        Return "You lose! Scissors beats Paper"
    Else IF humanChoice == "scissors" && computerChoice == "rock"
        computerScore++
        Return "You lose! Rock beats Scissors"
    Else IF computerChoice == "rock" && humanChoice == "paper"
        humanScore++
        Return "You win! Paper beats Rock"
    Else IF computerChoice == "paper" && humanChoice == "scissors"
        humanScore++
        Return "You win! Scissors beats Paper"
    Else IF computerChoice == "scissors" && humanChoice == "rock"
        humanScore++
        Return "You win! Rock beats Scissors"
    Else
        Return "It's a Tie!"
*/

function playRound(humanChoice, computerChoice) {
    if (humanChoice == "rock" && computerChoice == "paper") {
        computerScore++
        return "You lose! Paper beats Rock"
    } else if (humanChoice == "paper" && computerChoice == "scissors") {
        computerScore++ 
        return "You lose! Scissors beats Paper"
    } else if (humanChoice == "scissors" && computerChoice == "rock") {
        computerScore++ 
        return "You lose! Rock beats Scissors"
    } else if (computerChoice == "rock" && humanChoice == "paper"){
        humanScore++
        return "You win! Paper beats Rock"
    } else if (computerChoice == "paper" && humanChoice == "scissors"){
        humanScore++
        return "You win! Scissors beats Paper"
    } else if (computerChoice == "scissors" && humanChoice == "rock"){
        humanScore++
        return "You win! Rock beats Scissors"
    }
    else {
        return "It's a Tie!"
    }
}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

console.log("You picked: " + humanSelection)
console.log("The Computer picked: " + computerSelection)

console.log(playRound(humanSelection, computerSelection));
console.log(humanScore);
console.log(computerScore);