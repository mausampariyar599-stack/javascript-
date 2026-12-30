// string interpoleation ``


let name= "mausam"
let secondname="sandhya"

console.log(`My name is ${name} and my girlfname is ${secondname}`);
// `${}`is use to add strings 

//arko tarika string define garni  ....yelay index tha pauna help garxa ra proto type ni proto type ma upper lower arru haru ni hunxa


let gameCounter= new String('sandhyap')
console.log(gameCounter[7]);
console.log(gameCounter.length);
console.log(gameCounter.toUpperCase());


const anothername= gameCounter.slice(0,4);
console.log(anothername);
const bnothername=gameCounter.slice(-8,3)
console.log(bnothername);
let next=gameCounter.charAt(6)
console.log(next);
let n="  mausam  ";
console.log(n);
console.log(n.trim());
// trim lay agadi pachadi ko space lai trim garyo
// incluse lay check garyo xa keani vana ra ,replace lay check garyo ca kenai vanra 

let url ="https://Mausam//mausam09%pariyar"
console.log(url.replace('09%','_'));
console.log(url.includes('mausam'));
console.log(url.split('//'));










