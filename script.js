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

/* -PseudoCode-
Define playGame() - Need to play 5 rounds (Call playRound() x 5) & 
Keep track of score for both Human and Computer. After the 5 rounds, declare
a winner -

CREATE humanScore starting at 0
    CREATE computerScore starting at 0

    PLAY ROUND 1
        Get new human choice
        Get new computer choice
        Pass both choices to playRound
        Display returned result

    PLAY ROUND 2
        Get new human choice
        Get new computer choice
        Pass both choices to playRound
        Display returned result

    Repeat through round 5

    Display final scores

    IF human score is greater
        Display human winner
    ELSE IF computer score is greater
        Display computer winner
    ELSE
        Display tie
*/

function playGame() {

    let humanScore = 0;
    let computerScore = 0;

    let humanSelection;
    let computerSelection;


    function playRound(humanChoice, computerChoice) {
        if (humanChoice == "rock" && computerChoice == "paper") {
            computerScore++
            return "You lose! Paper beats Rock."
        } else if (humanChoice == "paper" && computerChoice == "scissors") {
            computerScore++ 
            return "You lose! Scissors beats Paper."
        } else if (humanChoice == "scissors" && computerChoice == "rock") {
            computerScore++ 
            return "You lose! Rock beats Scissors."
        } else if (computerChoice == "rock" && humanChoice == "paper"){
            humanScore++
            return "You win! Paper beats Rock."
        } else if (computerChoice == "paper" && humanChoice == "scissors"){
            humanScore++
            return "You win! Scissors beats Paper."
        } else if (computerChoice == "scissors" && humanChoice == "rock"){
            humanScore++
            return "You win! Rock beats Scissors."
        }
        else {
            return "It's a Tie!"
        }
    }

    console.log("Round One")
    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    console.log(playRound(humanSelection, computerSelection) + " Score: " + humanScore + ":" + computerScore);
    
    console.log("Round Two")
    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    console.log(playRound(humanSelection, computerSelection) + " Score: " + humanScore + ":" + computerScore);

    console.log("Round Three")
    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    console.log(playRound(humanSelection, computerSelection) + " Score: " + humanScore + ":" + computerScore);

    console.log("Round Four")
    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    console.log(playRound(humanSelection, computerSelection) + " Score: " + humanScore + ":" + computerScore);

    console.log("Round Five")
    humanSelection = getHumanChoice();
    computerSelection = getComputerChoice();
    console.log(playRound(humanSelection, computerSelection) + " Score: " + humanScore + ":" + computerScore);

    if (humanScore > computerScore) {
        console.log("You've Won The Game!")
    } else if (computerScore > humanScore) {
        console.log("You've lost the game, Better luck next time!")
    } else {
        console.log("The Game Ends in a DRAW!!!")
    }
}

playGame()