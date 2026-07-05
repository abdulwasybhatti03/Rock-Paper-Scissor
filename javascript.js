
function compchoice(){
   let rc=Math.ceil(Math.random()*3)
    if(rc==1){
        return "rock"
    }
    else if(rc==2){
        return "paper"
    }
    else{
        return "scissor"
    }
}

function userchoice(){
    let choice=prompt("Enter your choice: rock, paper, or scissor");
    return choice;
}
function winner(user,comp){
    
    if(user=="rock" && comp=="scissor"){
          alert("You WIN");
        
    }
    else if(user=="paper" && comp=="rock"){
        alert("You WIN");
       
    }
    else if((user=="scissor") && (comp=="paper")){
        alert("You WIN");
        
    } 
    else if(user==comp){
        alert("Its a TIE");
    }
    
    else{
        alert("You LOSE");
    }
      
    }

function playround(){
    let user,comp,conf;
   do{
    do{
   user=userchoice();
   if(user==null){
     conf=confirm("You entered an invalid choice. Do you want to try again?");
   if(!conf){
    alert("Game Over");
    return "g" ;}
   }}while(user==null);
   user=user.toLowerCase();
    comp=compchoice().toLowerCase();
   if((user!="rock" && user!="paper" && user!="scissor")||user==null){
   conf=confirm("You entered an invalid choice. Do you want to try again?");
   if(!conf){
    alert("Game Over");
    return "g" ;
            }                  }
    }while((user!="rock" && user!="paper" && user!="scissor"));
    winner(user,comp);

}
function startgame(){
    let rounds = prompt("Enter number of rounds you want to play");
let retur;
   for(let i=0;i<rounds;i++){
      retur= playround();
        if(retur=="g"){
           return;
        }
          
    }
   
}
console.log(startgame());