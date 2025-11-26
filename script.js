//  let userScore=0;
// let comScore=0;
// const choices=document.querySelectorAll(".choice");
// choices.forEach((choice)=>{
   
//     choices.addEventListener("click",()=>{
//         const userChoice= choice.getAttribute("id");
//         console.log("choice was clicked:",userChoice) ;
//     });
// });


let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorepara  = document.querySelector("#user-score");
 const compScorepara  = document.querySelector("#comp-score");

const genCompChoice=()=>{
    let options=["rock","paper","scissors"];
   const randIdx=Math.floor(Math.random()*3);
   return options[randIdx];


}

const drawGame=()=>{
   
    msg.innerText = "game was draw. play again..";
    msg.style.backgroundColor = "#081b31";
}
let ShowWinner =(userWin,compChoice,userChoice)=>{
    if(userWin){
   userScore++;
   userScorepara.innerText=userScore;
        msg.innerText = `you win!  your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }
    else{
  
        compScore++;
        compScorepara.innerText=compScore
        msg.innerText=compScore;
           msg.innerText = `you lose! ${compChoice} beats your ${userChoice}`;
             msg.style.backgroundColor = "red";
    }
}


const playGame = (userChoice) => {
    const compChoice = genCompChoice();  // lowercase c
    console.log("user choice =", userChoice);
    console.log("comp choice =", compChoice);

    if(userChoice === compChoice){
        drawGame();
    }
    else{
        let userWin=true;
        if(userChoice == "rock"){
            userWin= compChoice === "paper" ? false:true;
        }
        else if(  compChoice === "paper"){
            userWin= compChoice === "scissors" ? false:true;
        }
        else{
            userWin=compChoice ==="rock" ? false:true;
        }
        ShowWinner(userWin, compChoice,userChoice);
    }
};




choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        // console.log("choice was clicked:", userChoice); // ye hatao
        playGame(userChoice);
    });
});

