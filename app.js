//Access the score
let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScoreBoard = document.querySelector("#user-score");
const compScoreBoard = document.querySelector("#comp-score");

//Generate the computer choice
const genCompChoice = () => {
    const options = ["rock","paper","scissor"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
}

//Handling draw game 
const drawGame = () => {
    msg.innerText = "Game was Draw. Play Again!";
    msg.style.backgroundColor = "#081b31";
}

//Function to show the winner
const showWinner = (userWin, userChoice, compChoice) => {
    if (userWin){
        userScore++;
        userScoreBoard.innerText = userScore;
        msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }
    else{
        compScore++;
        compScoreBoard.innerText = compScore;
        msg.innerText = `You lose! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
    }
}

//Function to play the game
const playGame = (userChoice) => {
    const compChoice = genCompChoice();

    if(userChoice === compChoice){
        //Draw
        drawGame();
    }
    else{
        let userWin = true;
        if (userChoice==="rock"){
            //comp -> paper/scissor
            userWin = (compChoice==="paper") ? false : true ;
        }
        else if (userChoice==="paper"){
            //comp -> rock/scissor
            userWin = (compChoice==="scissor") ? false : true ;
        }
        else{
            //user -> scissor & comp -> rock/paper
            userWin = (compChoice==="rock") ? false : true ;
        }
        showWinner(userWin, userChoice, compChoice);
    }

}

//get the user choice
choices.forEach((choice) => {
    choice.addEventListener("click" , () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
}); 