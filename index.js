let choices = ["Rock", "Paper", "Scissors"]


let round = 1
let humanScore = 0
let computerScore = 0

// could have used if/else but this is much shorter and easier

function getComputerChoice() {
    let computerChoice = choices[Math.floor(Math.random() * 3)]
    return computerChoice
}

function getHumanChoice() {
    const cards = document.querySelectorAll(".card")
    for (let card of cards) {
        if (card.dataset.selected === "true") {
            return card.id
        }
    }
}

function updateScores() {
    
    const humanScoreContainer = document.querySelector(".playerScore")
    const computerScoreContainer = document.querySelector(".ComputerScore")
    
    humanScoreContainer.innerHTML = humanScore
    computerScoreContainer.innerHTML = computerScore
}

function updateRound() {
    const roundContainer = document.querySelector("#round-count")
    roundContainer.innerHTML = round
}



function playRound() {
    let humanChoice = getHumanChoice()
    if (humanChoice == undefined) {
        updateMessage("Please Choose Between one")
        return undefined
    }
    let computerChoice = getComputerChoice()

    if (choices.includes(humanChoice)) {
        if (humanChoice == computerChoice) {
            updateMessage("Draw")
            return 0
        }
        else if (humanChoice == "Rock" && computerChoice == "Paper" || humanChoice == "Paper" && computerChoice == "Scissors" || humanChoice == "Scissors" && computerChoice == "Rock") {
            updateMessage("Computer Won")
            return -1
        }
        updateMessage("You Won")
        return 1
    }
    updateMessage("SomeThing Went Wrong")
    return undefined
}





document.querySelector(".audio-tag-container").addEventListener("click", (e) => {
    const soundButton = e.target
    const soundButtonState = soundButton.dataset.state;

    const audioElement = document.querySelector("#bgMusic")

    if (soundButtonState == "mute") {
        soundButton.dataset.state = "sound"
        soundButton.classList.add("sound")
        if (audioElement) {
            audioElement.play()
        }
    }
    else {
        soundButton.dataset.state = "mute"
        soundButton.classList.remove("sound")
        if (audioElement) {
            audioElement.pause()
        }
    }
})

document.querySelector("#play").addEventListener("click", () => {
    const mainInterface = document.querySelector(".mainInterface")
    const startScreen = document.querySelector(".startInterface")

    const displayNone = "displayNone"

    if (!startScreen.classList.contains(displayNone)) {
        startScreen.classList.add(displayNone)
    }
    mainInterface.classList.remove(displayNone)
})


function changeSelectedCardColor(e) {
    const clickedCard = e.target
    const cards = document.querySelectorAll(".card")

    cards.forEach((card) => {
        if (card == clickedCard) {
            card.style["backgroundColor"] = "#e82066"
            card.dataset.selected = "true"
        }
        else {
            card.style["backgroundColor"] = "transparent"
            card.dataset.selected = "false"
        }
    })
}

function updateMessage(message) {
    const messageContainer = document.querySelector(".message")
    messageContainer.textContent = message
}

function gameManager() {
    const reuslt = playRound()
    if (reuslt === 1) {
        humanScore++
    }
    else if (reuslt === -1) {
        computerScore++
    }
    updateScores()
    if (round >= 5) {
        if (humanScore > computerScore) {
            updateMessage(`You Won By ${humanScore - computerScore} points`)
        }
        else if (humanScore < computerScore) {
            updateMessage(`Computer Won By ${computerScore - humanScore}`)
        }
        else {
            updateMessage("it was a Draw")
        }
        giveResetOption()
    }
    else {
        round++
        updateRound()
    }
}



function giveResetOption() {
    const battleButton = document.querySelector("#battle")
    battleButton.onclick = reset
    battleButton.innerText = "Reset"
}

function reset() {
    humanScore = 0
    computerScore = 0
    round = 1
    updateScores()
    updateRound()
    updateMessage("WhoEver Scores Five Points First Wines")
    const battleButton = document.querySelector("#battle")
    battleButton.innerText = "Battle"
    battleButton.onclick = gameManager
}