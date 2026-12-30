const time=document.querySelector('.time')

setInterval(function () {
    const timer=new Date();
    time.innerHTML=timer.toLocaleTimeString()
},1000)


const start=document.querySelector('#start')
const stop=document.querySelector('#stop')
const reset=document.querySelector('#reset')

const clock=document.querySelector('.clock')

let second=0;
let interval=null;

function display(){
    let hr=Math.floor(second/3600);
    let min=Math.floor((second%3600)/60)
    let sec=second%60

 hr=hr<10? '0'+hr:hr;
 min=min<10? '0'+min:min;
 sec=sec<10? '0'+sec:sec;

 clock.innerHTML=`${hr}:${min}:${sec}`

}


// start.addEventListener('click',function(){
// function set(){
//     second++;
//     display();
// }
// let l=setInterval(set,1000)
// })

// stop.addEventListener('click',function(){
//     clearInterval(l)
// })



start.addEventListener('click',function(){
if(interval==null){
interval =setInterval(function(){
second++
display();
},1000)
}
}
)

stop.addEventListener('click',function(){
    clearInterval(interval)
        interval=null

})

reset.addEventListener('click',function(){
     clearInterval(interval)
        interval=null
second=0;
    display()
})



// const body = document.querySelector('body');
// const colors = ['red', 'green', 'yellow'];
// let index = 0;

// body.addEventListener('click', function () {
//   body.style.backgroundColor = colors[index];
//   index = (index + 1) % colors.length; // Loops back to 0 after the last color
// });






const body = document.querySelector('body');
// const colors = ['red', 'green', 'yellow','white'];
let index = 0;
// let intervalId = null;

// body.addEventListener('click', function () {
//   // Prevent creating multiple intervals if clicked again
//   if (intervalId !== null) return;

//   intervalId = setInterval(function () {
//     body.style.backgroundColor = colors[index];
//     index = (index + 1) % colors.length; // Moves 0 -> 1 -> 2 -> 0
//   }, 1000);
// });




// body.addEventListener('click', function () {
//   if (intervalId !== null) {
//     // Stop the color changing if it is already running
//     clearInterval(intervalId);
//     intervalId = null;
//   } else {
//     // Start cycling colors every 1 second
//     intervalId = setInterval(function () {
//       body.style.backgroundColor = colors[index];
//       index = (index + 1) % colors.length;
//     }, 1000);
//   }
// });


document.querySelector('body').addEventListener('click', startChangingColor);

// document.querySelector('body').addEventListener('click', stopChangingColor);

const randomColor = function () {
  const hex = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += hex[Math.floor(Math.random() * 16)];
  }
  return color;
};

let intervalId;
const startChangingColor = function () {
  if (!intervalId) {
    intervalId = setInterval(changeBgColor, 1000);
  }

  function changeBgColor() {
    document.body.style.backgroundColor = randomColor();
  }
};
const stopChangingColor = function () {
  clearInterval(intervalId);
  intervalId = null;
};






