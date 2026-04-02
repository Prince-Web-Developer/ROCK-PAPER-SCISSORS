let choices = ["rock","paper","scissors"]

// could have used if/else but this is much shorter and easier

function getComputerChoice(){
    return choices[Math.random() * 3]
}

function getHumanChoice(){
    return prompt("Enter a choice 'rock','paper','scissors'").toLowerCase()
}


function playRound(){
    let humanChoice = getHumanChoice()
    let computerChoice = getComputerChoice()

    if (choices.includes(humanChoice)){
        if (humanChoice == computerChoice){
            return 0
        }
        else if (humanChoice == "rock" && computerChoice == "paper" || humanChoice == "paper" && computerChoice == "scissors" || humanChoice == "scissors" && computerChoice == "rock"){
            return -1
        }
        return 1
    }
}