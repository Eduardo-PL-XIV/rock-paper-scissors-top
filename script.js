/* -PsudoCode-
SET up VAR computerChoice
CREATE getComputerChoice()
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

function getComputerChoice() {
    let computerChoice = Math.random();

    if (computerChoice <= .33) {
        computerChoice = "Rock"
    } else if (computerChoice >= .34 && computerChoice <= .66) {
        computerChoice = "Paper"
    } else {
        computerChoice = "Scissors"
    }
    return computerChoice
}
console.log(getComputerChoice())

/* -PsudoCode-
CREATE getHumanChoice()
    LET humanChoice to PROMPT user "Pick Rock, Paper, or Scissors"
    return humanChoice
*/

function getHumanChoice() {
    let humanChoice = prompt("Pick Rock, Paper, or Scissors")
    return humanChoice
}

console.log(getHumanChoice())