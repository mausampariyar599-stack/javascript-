// date ++++++++++++
let Mydate= new Date();
// console.log(Mydate.toString());
// console.log(Mydate.toDateString());
// console.log(Mydate.toLocaleString());
// console.log(Mydate.toLocaleDateString());
// console.log(Mydate.toLocaleTimeString());
// console.log(Mydate.toISOString());
// console.log(typeof Mydate);



let myownDate = new Date(2006,5,20);// date js ma month 0 bata suru hunxa 
console.log(myownDate.toDateString());

let myStamp= Date.now();
console.log(myStamp);//time milisecond ma vanxa
console.log(myownDate.getTime());



