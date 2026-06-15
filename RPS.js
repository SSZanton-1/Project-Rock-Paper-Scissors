console.log('hello world');
//create global variables
let computerAnswer;
let userAnswer;
let computerWins = 0;
let userWins = 0;

//have the computer choose between rock, paper, scissors
function getComputerChoice() {
    const choice = Math.floor(Math.random()*3);
    if (choice === 0){
computerAnswer  = 'Rock'
    } else if (choice === 1){
        computerAnswer = 'Paper'
    } else {
        computerAnswer = 'Scissors'
    }
}

//promt user for selection between rock, paper, scissors
function getUserChoice() {
    userAnswer = prompt ('What will your selection be? (Rock, Paper, Scissors)');
}



//repeat until there is a winner
while (computerWins < 3 && userWins < 3){


getComputerChoice();

getUserChoice();
//compare between the computer and user to determine who won, unless there is a draw


console.log('The computer chose ' + computerAnswer);
console.log('You have chosen ' + userAnswer);
//declare winner
//Rock answer
if (userAnswer === 'Rock' && computerAnswer === 'Rock'){
    console.log('R-O-C-k, in the USA(draw)')
} else if (userAnswer === 'Rock' && computerAnswer === 'Scissors'){
    console.log("You're the Winner!");
    userWins++;
}
else if (userAnswer === 'Rock' && computerAnswer === 'Paper'){
    console.log('You lost, better luck next time!');
    computerWins ++;

//Paper answer
} else if (userAnswer === 'Paper' && computerAnswer === 'Paper'){
    console.log('Wanna hear a joke about paper? Never mind... it\'s tearable(draw)')
} else if (userAnswer === 'Paper' && computerAnswer === 'Rock'){
    console.log("You're the Winner!");
    userWins++;
}
else if (userAnswer === 'Paper' && computerAnswer === 'Scissors'){
    console.log('You lost, better luck next time!');
    computerWins ++;

//Scissors answer
} else if (userAnswer === 'Scissors' && computerAnswer === 'Scissors'){
    console.log('Why were the scissors the best? Because they were a cut above the rest... (draw)')
} else if (userAnswer === 'Scissors' && computerAnswer === 'Paper'){
    console.log("You're the Winner!");
    userWins++;
}
else if (userAnswer === 'Scissors' && computerAnswer === 'Rock'){
    console.log('You lost, better luck next time!');
    computerWins ++;
}
//add to total number of wins
console.log('The computer has ' + computerWins + ' wins.');
console.log('You have ' + userWins + ' wins.');


}

//declare overall winner, whomever reaches 3 wins first
if (computerWins === 3){
    console.log('The computer wins this time');
} else if (userWins === 3){
    console.log('You have won! Woohoo!');
}