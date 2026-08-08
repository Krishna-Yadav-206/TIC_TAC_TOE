let boxes =document.querySelectorAll(".box");
let reset =document.querySelector("#reset-game");
let newgame =document.querySelector("#new-game");
let winmsg =document.querySelector("#msg");
let msgContainer =document.querySelector(".msg-Winner");
let turnO =true //true = O , false = X
let count =0;
const winPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]];
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;
    count++; // 👈 Har move par count 1 badhega

    let isWinner = checkWinner(); // Modify checkWinner to return true if someone wins

    if (count === 9 && !isWinner) {
      gameDraw(); // 👈 9 moves ho gaye aur koi nahi jeeta toh Draw!
    }
  });
});
const newgamestart =() => {
    turnO =true;
    enableboxes();
    msgContainer.classList.add("hide");
    reset.classList.remove("hide");
    count =0;
};
const resetgame =() => {
    turnO =true;
    enableboxes();
    msgContainer.classList.add("hide");
    count =0;
}
const disableboxes =() => {
    for(box of boxes){
        box.disabled = true;
    }
}
const enableboxes =() => {
    for(box of boxes){
        box.disabled = false;
        box.innerText ="";
    }
}
let showWinner = (winner) => {
    winmsg.innerText =`Congrutulations , Winner is ${winner} `;
    msgContainer.classList.remove("hide");
    disableboxes();
    reset.classList.add("hide");
    return true; 
}
const gameDraw = () => {
  msg.innerText = `Game was a Draw. 🤝`;
  msgContainer.classList.remove("hide");
  disableBoxes(); 
};
let checkWinner = () => {
    for(let pattern of winPattern){
    let pat1 = boxes[pattern[0]].innerText;
    let pat2 = boxes[pattern[1]].innerText;
    let pat3 = boxes[pattern[2]].innerText;

    if(pat1 != "" && pat2 != "" && pat3 != ""){
        if(pat1 === pat2 && pat2 === pat3){
            let isWinner = showWinner(pat1);
            if (isWinner) {
                return true;
            }
        }
    }
}}
reset.addEventListener("click",() => {
    resetgame();
})
newgame.addEventListener("click",() => {
    newgamestart();
})