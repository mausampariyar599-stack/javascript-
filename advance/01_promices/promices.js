const PromiceOne=new Promise(function(resolve,reject){
setInterval(function(){
console.log("Hey");
resolve();
},1000)
})
PromiceOne