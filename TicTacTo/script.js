let boxes = document.querySelectorAll('.box');  
let resetButton = document.querySelector('#resetButton');
let newGameButton = document.querySelector('#newGameButton');
let msgcontainer = document.querySelector(".msg-container");
let msg = document.querySelector("#message");

let turnO = true; //Player O

const resetGame = () => {
  turnO = true;
  enableBoxes();

}
const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

boxes.forEach ((box) => {
    box.addEventListener('click', () => {
        // console.log('Box clicked');
        box.innerText = turnO ? 'O' : 'X';
        turnO = !turnO;
        box.disabled = true;
        checkWinner();
    });
});
const disableBoxes = () => {
    for (let box of boxes){
        box.disabled=true;
    }
}
const enableBoxes = () => {
    for (let box of boxes){
        box.disabled=false;
        box.innerText="";
        msgcontainer.classList.add("hide");
    }
}
const showWinner = (winner) => {
    msg.innerText = "Congratulations! " + winner + " is the winner!";
    msgcontainer.classList.remove("hide");
    disableBoxes();
}
const checkWinner = () => {
   for(let pattern of winPatterns) {
    // console.log(pattern[0],pattern[1],pattern[2]);
    // console.log(boxes[pattern[0]].innerText,boxes[pattern[1]].innerText,boxes[pattern[2]].innerText);
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;
     if(pos1Val != ""&&pos2Val!=""&&pos3Val!=""){
        if(pos1Val == pos2Val && pos2Val == pos3Val){
        //  console.log('Winner is', pos1Val);
         showWinner(pos1Val);
        }
     }
    }
};
newGameButton.addEventListener("click", resetGame);
resetButton.addEventListener("click", resetGame);


