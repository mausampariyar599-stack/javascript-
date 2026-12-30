// let price=900;
// if (price>900) {
//     console.log(`price is greater than ${price}`);
    
// }
// else if (price<900) {
//     console.log(`price is less than${price}`);
    
// }
// else{
//     console.log("price is 900");
    
// }


// +++++++++++++++++++ switch ++++++++++++++++++++++++=
// let month=3
// switch (month) {
//     case 1:
//         console.log("jan");
        
//         break;
//     case 2:
//         console.log("feb");
        
//         break;
//     case 3:
//         console.log("mar");
        
//         break;
//     case 4:
//         console.log("api");
        
//         break;

//     default:
//         console.log("defult are match");
        
//         break;

// ++++++++++++ truthy or falsy value ++++++++++++++++


// assume garinxa assing garako value truth xa vani ane string ""khali deya par false mainaxa
// array [] deya truthy maninaxa 


// truthy value :[],"anything",true,1,"0",'false',{},function(){}
const person="mausam";
if (person) {
    console.log("mausam is person ");
    
}
else{

    console.log("mausam is not person");
    
};

// falsy value :    -0,  false ,0,BigInt 0n,"",null,undefined ,NAN
const persn="";
if (persn) {
    console.log("mausam is person ");
    
}
else{

    console.log("mausam is not person");
    
};

// ++++++++++++++++++++ Nullish coleasing operatoy (??):Null ,undefine ++++++++++++++++++++
// null ra undefine check garna use garinxa database ma kailay kai duita value dinxa tesma aauta value launa parxa null lai ra unedfine lai chcek garara seprate rakxa

let value;
value =null??12
// value=undefine??122

// value =19??21


console.log(value );


// terniary operator
// condition ? true :false


const iceTeaPrice=221;
iceTeaPrice>=123 ? console.log("bring ice tea")
:console.log("doesnt birng icetea")

//if else condition in one line










































