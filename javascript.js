let randomchoice =()=>{
    return Math.ceil(Math.random()*3)
}
function compchoice(rc){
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
function winner(userchoice,compchoice){
    if(userchoice==compchoice){
        alert("Its a TIE");
    }
    else if((userchoice=="ROCK"||))
}