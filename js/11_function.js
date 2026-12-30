// function addTwonum(num1,num2){
//     console.log(num1+num2);

    
// }
// addTwonum(212,31);



// function addTwonum(num1,num2){
//     // let result=num1+num2;
//     // return result; //method 1
// //method 2

// return num1+num2;

// }
// const result=addTwonum(212,31);
// console.log("Result:",result);


// function username(name){
//     if(name===undefined){
//         console.log("please enter name ");
//         return
//     }
//     return `${name}is just logged in`
// }
// // console.log(username("mausam"));
// console.log(username());

// cart ma manxea lay saman thapako thapai garda parameter ma kati ota rakhni kura 
//jati ota argument deya ni hold garxa spread jastai hunxa yesko nam restoperator
function CalculateCartPrice (...num){
    return num;
}
// console.log(CalculateCartPrice(12,31,12,32,1,12,12,21,2));


const user = {
 uname:"mausam",
 price:332
}
function handelObject(anyObject){
    console.log(`user name is${anyObject.uname}and price is${anyObject.price}`);
    
}
// handelObject(user);

// sedhai object ni pass garna milxa
handelObject({uname:"mausam",price:12,})




const array=[12,132,3,4,45,21]

function newarray(returnarray){
return returnarray[1]
}
 console.log(newarray(array));















