const cells=document.querySelectorAll(".cell");
const statustext=document.querySelector("#statustext");
const restartbtn=document.querySelector("#restartbtn");
const win_conditions=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];
let options=["","","","","","","","",""];
let currentplayer= "X";
let running=false;
initializegame();
function initializegame(){
cells.forEach(cell => cell.addEventListener("click",cellclicked));
restartbtn.addEventListener("click",restartgame);
statustext.textContent= `${currentplayer}'s turn`;
running= true;
}
function cellclicked(){
  const cell_index= this.getAttribute("cellindex");

  if(options[cell_index] != "" || !running ){
    return;
  }
  update(this,cell_index);
  checkwinner();
}
function update(cell,index){
    options[index]= currentplayer;
    cell.textContent= currentplayer;
}
function changeplayer(){
   currentplayer= (currentplayer == "X") ? "O" : "X";

   statustext.textContent= `${currentplayer}'s turn`;
}
function checkwinner(){
  let roundwon=false;

  for(let i=0;i<win_conditions.length;i++)
  {
    const condition=win_conditions[i];
    const cellA= options[condition[0]];
    const cellB= options[condition[1]];
    const cellC= options[condition[2]];

    if(cellA == "" || cellB == "" || cellC == "")
    {
        continue;
    }
    if(cellA == cellB && cellB == cellC)

        {
            roundwon= true;

            break;
        }
  }
  if(roundwon)
  {
    statustext.textContent= `${currentplayer} Wins!`;

    showWinningGif();
    running= false;
  }
  else if(!options.includes(""))
  {
    statustext.textContent= `Draw!`;
    running=false;
  }
  else
  {
    changeplayer();
  }
}
function restartgame(){
  let audio=document.getElementById("restartbtn");
  function music()
  {
    let play= new Audio("music.mp3");
    play.play();
  }
  audio.addEventListener("click",music);
   currentplayer = "X";
   options= ["", "", "", "", "", "", "", "", ""];
   statustext.textContent= `${currentplayer}'s turn`;
   cells.forEach(cell => cell.textContent="");
   running= true;
}
document.getElementById("loggingout").addEventListener("click",function()
{
  localStorage.removeItem("rememberuser");

  localStorage.removeItem("user");

  window.location.href= "index.html";
}
);

function showWinningGif() {
  const gifContainer = document.getElementById("win-gif-container");
  gifContainer.style.display = "block";

  // Optional: Automatically hide the GIF after a few seconds
  setTimeout(() => {
      gifContainer.style.display = "none";
  }, 2000); // Hide after 5 seconds
};