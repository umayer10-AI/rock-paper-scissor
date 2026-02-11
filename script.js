let us = 0;
let cs = 0;

const choices = document.querySelectorAll(".choice");
let msg = document.querySelector(".msg");

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");


const genCompChoice = () => {
    const options = ["rock","paper","scissor"];
    const ranIdx = Math.floor(Math.random()*3);
    return options[ranIdx];
}

const drawGame = () => {
    console.log("The Game Is Draw");
    msg.innerText = "The Game Is Draw 😁";
    // msg.style.backgroundColor = "blue";
}

const showWinner = (userWIn, userChoice, compChoice) => {
    if(userWIn){
        us++;
        userScorePara.innerText = us;
        console.log("I Am Win 😎");
        msg.innerText = `I Am Win 😎.Your ${userChoice} beats ${compChoice}`;
        // msg.style.backgroundColor = "green";
    }
    else{
        cs++;
        compScorePara.innerText = cs;
        msg.innerText = `I Am Lose 😭. ${compChoice} beats Your ${userChoice}`;
        // msg.style.backgroundColor = "skyblue";
    }
}

const playGmae = (userChoice) => {
    
    const compChoice = genCompChoice();

    if(userChoice === compChoice){
        drawGame();
    }
    else{
        let userWIn = true;
        if(userChoice === "rock"){
            let userWIn = compChoice === "paper" ? false : true;
        }
        else if(userChoice === "paper"){
            userWIn = compChoice === "scissor" ? false : true;
        }
        else{
            userWIn = compChoice === "rock" ? false : true;
        }
        showWinner(userWIn, userChoice, compChoice);
    }
}

choices.forEach(v => {
    v.addEventListener("click", () => {
        let userChoice = v.getAttribute("id");
        playGmae(userChoice);
    })
})