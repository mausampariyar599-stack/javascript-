const random =Math.round(Math.random()*100 +1);

const input=document.querySelector('#guessfield')
const submitguess=document.querySelector('#submitguess')
const previous=document.querySelector('.previous')
const remaning=document.querySelector('.remaning')
const loworhi=document.querySelector('.loworhi')
const result=document.querySelector('.result')


const p =document.createElement('p')

let prevGuess=[];
let numGuess=1


let playGame=true;
if (playGame) {
    submitguess.addEventListener('click',function(e){
        e.preventDefault();
        console.log(e);
        
        const guess=parseInt(input.value)
        validation(guess);
    })
    
}


function validation(guess) {
    if (guess==isNaN) {
        alert("Enter valid number")
    }
    else if (guess > 100) {
        alert("Enter number less than 100")
    }
    else if (guess < 0) {
        alert("Enter number greater than 0")
    }
    else{
        prevGuess.push(guess);
        if (numGuess==11) {
            displayGuess(guess)
            displayMessage(`Game Over your random number is ${random}`)
endGame();
        }
        else{
            displayGuess(guess)
            checkGuess(guess)
        }
    }
}
function checkGuess(guess) {
    if (guess===random) {
        displayMessage(`You guess it right`)
        endGame()
    }
    else if (guess>random) {
              displayMessage(`You guess it too high`) 
    }
    else if (guess<random) {
              displayMessage(`You guess it too low`) 
    }
}


function displayGuess(guess) {
    input.value=''
previous.innerHTML +=`${guess} `
numGuess++
remaning.innerHTML=`${11-numGuess}`
}

function displayMessage(message) {
    loworhi.innerHTML=`<h2>${message}</h2>`
}
function endGame() {
    input.value=''
    input.setAttribute('disable','')
    p.classList.add('button')
    p.innerHTML=`<h2 id="New">Start new game </h2>`
    result.appendChild(p)
    playGame= false
newGame()
}
function newGame() {
    const New = document.querySelector('#New')
    New.addEventListener('click',function(e){
        const newRandom=parseInt(Math.random()*100+1)
prevGuess=[]
numGuess=1

previous.innerHTML=''
remaning.innerHTML=`${11-numGuess}`
input.removeAttribute('disable')

result.removeChild(p)
        playGame=true
    })
}













