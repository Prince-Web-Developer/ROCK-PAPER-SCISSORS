let choices = ["rock","paper","scissors"]

// could have used if/else but this is much shorter and easier

function getComputerChoice(){
    return choices[Math.random() * 3]
}

