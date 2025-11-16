
// HOME VARIABLES
const btn1El = document.querySelector("#btn-add1");
const btn2El = document.querySelector("#btn-add2");
const btn3El = document.querySelector("#btn-add3");
let homeScoreEl = document.querySelector("#home-score")
let counterHome = 0;
let firstDigit = "0";

// GUEST VARIABLES
const btn4El = document.querySelector("#btn-add1-guest");
const btn5El = document.querySelector("#btn-add2-guest");
const btn6El = document.querySelector("#btn-add3-guest");
let guestScoreEl = document.querySelector("#guest-score")
let counterGuest = 0;


// HOME SCORE FUNCTIONS
btn1El.addEventListener("click", function(){
    counterHome += 1;
    if (counterHome < 10){
        homeScoreEl.textContent = firstDigit + counterHome;
    }else{
        homeScoreEl.textContent = counterHome;
    }
})

btn2El.addEventListener("click", function(){
    counterHome += 2;
    if(counterHome < 10){
        homeScoreEl.textContent = firstDigit + counterHome;
    } else{
        homeScoreEl.textContent = counterHome;
    }
})


btn3El.addEventListener("click", function(){
    counterHome += 3;
    if(counterHome < 10){
        homeScoreEl.textContent = firstDigit + counterHome;
    } else{
        homeScoreEl.textContent = counterHome;
    }
})

// GUEST SCORE FUNCTIONS
btn4El.addEventListener("click", function(){
    counterGuest += 1;
    if (counterGuest < 10){
        guestScoreEl.textContent = firstDigit + counterGuest;
    }else{
        guestScoreEl.textContent = counterGuest;
    }
})

btn5El.addEventListener("click", function(){
    counterGuest += 2;
    if(counterGuest < 10){
        guestScoreEl.textContent = firstDigit + counterGuest;
    } else{
        guestScoreEl.textContent = counterGuest;
    }
})


btn6El.addEventListener("click", function(){
    counterGuest += 3;
    if(counterGuest < 10){
        guestScoreEl.textContent = firstDigit + counterGuest;
    } else{
        guestScoreEl.textContent = counterGuest;
    }
})

