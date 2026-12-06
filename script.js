/* -PsudoCode-
SET up VAR computerChoice
CALL getComputerChoice()
    COMPUTE random number
        CALL Math.random()
        - Generates a random number >= 0 & < 1
    CONDITIONAL
        IF number <= .33
            SET Choice = "Rock"
        ELSE IF number >= .34 && <= .66
            SET Choice = "Paper"
        ELSE
            SET Choice = "Scissors"
    RETURN Choice
 */

let computerChoice = Math.random()

function getComputerChoice() {
    if (computerChoice <= .33) {
        computerChoice = "Rock"
    } else if (computerChoice >= .34 && computerChoice <= .66) {
        computerChoice = "Paper"
    } else {
        computerChoice = "Scissors"
    }
}
getComputerChoice()
console.log(computerChoice)