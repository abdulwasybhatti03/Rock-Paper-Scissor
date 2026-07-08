        // GLOBAL VARIABLES

let userscore=0;
let compscore=0;

// COMPUTER CHOICE FUNCTION

function compchoice(){
   let rc=Math.ceil(Math.random()*3)
    if(rc==1){       return "rock"   }

    else if(rc==2){     return "paper"   }

    else{       return "scissor"   }
}

// USER CHOICE FUNCTION

function userchoice(){
    let choice=prompt("Enter your choice: rock, paper, or scissor");
    return choice;
}

// WINNER FUNCTION

function winner(user,comp){
    
    if(user=="rock" && comp=="scissor"){   alert("You WIN");  userscore++;     }

    else if(user=="paper" && comp=="rock"){     alert("You WIN"); userscore++; }

    else if((user=="scissor") && (comp=="paper")){    alert("You WIN"); userscore++;  } 

    else if(user==comp){     alert("Its a TIE"); }  

    else{      alert("You LOSE"); compscore++;}  }

    //PLAY ROUND FUNCTION

function playround(){
    let user,comp,conf;
   do{
    do{ user=userchoice(); if(user==null){  conf=confirm("You entered an invalid choice. Do you want to try again?"); if(!conf){  alert("Game Over");  return "g" ;}  } }while(user==null);

   user=user.toLowerCase();

    comp=compchoice().toLowerCase();

   if((user!="rock" && user!="paper" && user!="scissor")||user==null){ conf=confirm("You entered an invalid choice. Do you want to try again?"); if(!conf){ alert("Game Over");  return "g" ;       }                  }

}while((user!="rock" && user!="paper" && user!="scissor"));

    winner(user,comp);
}

// START GAME FUNCTION

function startgame(){
    let rounds;
    do{      rounds=parseInt(prompt("Enter the number of rounds you want to play:"));
   
    if(isNaN(rounds)||rounds<=0){ if(!confirm("Please enter a valid positive number or press cancel to exit.")){ alert("Game Over");  return;  }  }
   
}while(isNaN(rounds)||rounds<=0);
  
userscore=0;  compscore=0;

let retur;
   for(let i=0;i<rounds;i++){   retur= playround();    if(retur=="g"){       return;    }  }
  
   if(userscore>compscore){   alert("You WIN the game!");  }
  
   else if(userscore==compscore){   alert("Its a TIE!");  }
  
   else {  alert("Computer WINS the game!"); }
 
   console.log("Final Score - You: " + userscore + ", Computer: " + compscore);
}
