console.log('hello world');
//create global variables
let computerWins = 0;
let userWins = 0;




  //promt user for selection between rock, paper, scissors
function getUserChoice() {
    const answer = prompt ('What will your selection be? (Rock, Paper, Scissors)');
    return answer[0].toUpperCase()+answer.slice(1).toLowerCase();
}
//have the computer choose between rock, paper, scissors
function getComputerChoice() {
    const choice = Math.floor(Math.random()*3);
    if (choice === 0){
return 'Rock'
    } else if (choice === 1){
        return 'Paper'
    } else {
        return 'Scissors'
    }
}

//create a function named playRound that utilizes userChoice and computerChoice
function playRound(userSelection, computerSelection){console.log('The computer chose ' + computerSelection);
console.log('You have chosen ' + userSelection);

//declare winner
//Rock answer
if (userSelection === 'Rock' && computerSelection === 'Rock'){
    console.log('R-O-C-k, in the USA(draw)')
} else if (userSelection === 'Rock' && computerSelection === 'Scissors'){
    console.log("You're the Winner!");
    userWins++;
}
else if (userSelection === 'Rock' && computerSelection === 'Paper'){
    console.log('You lost, better luck next time!');
    computerWins ++;

//Paper answer
} else if (userSelection === 'Paper' && computerSelection === 'Paper'){
    console.log('Wanna hear a joke about paper? Never mind... it\'s tearable(draw)')
} else if (userSelection === 'Paper' && computerSelection === 'Rock'){
    console.log("You're the Winner!");
    userWins++;
}
else if (userSelection === 'Paper' && computerSelection === 'Scissors'){
    console.log('You lost, better luck next time!');
    computerWins ++;

//Scissors answer
} else if (userSelection === 'Scissors' && computerSelection === 'Scissors'){
    console.log('Why were the scissors the best? Because they were a cut above the rest... (draw)')
} else if (userSelection === 'Scissors' && computerSelection === 'Paper'){
    console.log("You're the Winner!");
    userWins++;
}
else if (userSelection === 'Scissors' && computerSelection === 'Rock'){
    console.log('You lost, better luck next time!');
    computerWins ++;
}
//display number of wins
console.log('You have ' + userWins + ' wins. The computer has ' + computerWins + ' wins.');

}






// compare between the computer and user to determine who won, unless there is a draw
//(moved code somewhere)


//repeat until there is a winner
while (computerWins + userWins < 5){
const computerSelection = getComputerChoice();

const userSelection = getUserChoice();
playRound(userSelection, computerSelection);
}






//declare overall winner, whomever reaches has the most wins after 5 matches
if (computerWins >userWins){
    console.log('The computer wins this time');
} else if (userWins >computerWins){
    console.log('You have won! Woohoo!');
}