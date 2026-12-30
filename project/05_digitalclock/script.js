const clock=document.querySelector('.clock')
// console.log(clock);

setInterval(function(){
const time = new Date()

// console.log(time.toLocaleTimeString());
clock.innerHTML=time.toLocaleTimeString();
},1000)




//interval vanxa 1000 vanko 1 sec ho harak sec ma change vako time dekhauxa