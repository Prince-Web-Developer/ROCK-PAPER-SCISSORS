let choices = ["rock","paper","scissors"]

// could have used if/else but this is much shorter and easier

function getComputerChoice(){
    return choices[Math.floor(Math.random() * 3)]
}

function getHumanChoice(){
    return (prompt("Enter a choice 'rock','paper','scissors'")).toLowerCase()
}


function playRound(){
    let humanChoice = getHumanChoice()
    let computerChoice = getComputerChoice()

    if (choices.includes(humanChoice)){
        if (humanChoice == computerChoice){
            alert("Draw")
            return undefined
        }
        else if (humanChoice == "rock" && computerChoice == "paper" || humanChoice == "paper" && computerChoice == "scissors" || humanChoice == "scissors" && computerChoice == "rock"){
            alert(`Computer won this round as computer choosed ${computerChoice}`)
            return -1
        }
        alert(`You Won This Round as computer choosed ${computerChoice}`)
        return 1
    }
}


function playGame(){
    let humanScore = 0
    let computerScore = 0

    for (let i = 0; i<5; i++){
        let result = playRound()
        if (result != undefined){
            result == 1 ? humanScore++ : computerScore++
        }
    }

    alert(`Score : ${humanScore},${computerScore}`)
    if (humanScore > computerScore){
        alert("You Won")
    }
    else if(computerScore > humanScore){
        alert("Computer Won")
    }
    else{
        alert("It Was a Tie....")
    }

    alert("Reload to restart")
}

// playGame()

document.querySelector(".audio-tag-container").addEventListener("click",(e)=>{
    const soundButton = e.target
    const soundButtonState = soundButton.dataset.state;

    const audioElement = document.querySelector("#bgMusic")

    if (soundButtonState == "mute"){
        soundButton.dataset.state = "sound"
        soundButton.classList.add("sound")
        audioElement.play()
    }
    else{
        soundButton.dataset.state = "mute"
        soundButton.classList.remove("sound")
        audioElement.pause()
    }
})