 let myarry = new Array(1,2,3,4,5,6)
//  console.log(myarry);
//  myarry.push(12);//add 12 in the array 
//  console.log(myarry);
//  myarry.pop();
//  console.log(myarry);//pop lay last element of array lai hatauxa 
//  //shift ra unshift push ra pop jhai tara aagadi ko element lai prority dinxa yeslay

//  myarry.unshift(6);//aagadi 6 aauxa ane aru shift hunxa 
//  console.log(myarry);
//  myarry.shift();//tyo aagadi vako value lai hatauxa just like pop
//  console.log(myarry);
 

//  const mya=myarry.join();//array lai string ma convert garxa 
//  console.log(mya);
//  console.log(typeof mya);
 
// console.log("A",myarry);//original array 


 let nmy1=myarry.slice(1,4)
//  console.log("B",myarry); // original array after slice  yo ma kai change hudaina 
//  console.log(nmy1);//index 1-3 sama ko hunxa 2,3,4
 

 let nmy2=myarry.splice(1,4) //yeslay index 1-4 lauxa 2,3,4,5
//  console.log("C",myarry);//original array ma splice aako lai remove gardinxa ane 1,6 matra hunxa 
//  console.log(nmy2);
        
//adding different array 

let marvel=["thor","ironman","spiderman"];
let dc=["superman","batman","flash"];
let all=marvel.concat(dc);//add two array
// console.log(all);


// console.log("using spread to add array ");

let all_heros=[...marvel,...dc]//spread it also add array aautai thau ma rakxa 
// console.log(all_heros);

//array ko vitra multiple array ane teslai single array garauni 

const ar=[1,2,3,[12,32,4],23,32,[2,4,1,4,[2,4,5,3]]]
const newo=ar.flat(Infinity);
// console.log(newo);
//flat use gara array haru lai single array ma convert ane kati depth ma jani vani kura aafu define garni ya mailay infinite garya



console.log(Array.from("MAUSAM"));
console.log(Array.from({name:'mausam'}));//jun lai convert garnsakdina[] chordinxa


// kunai pani varibale haru lai array ma convert
let score1=123
let score2=134
let score3=448
console.log(Array.of(score1,score2,score3));
















