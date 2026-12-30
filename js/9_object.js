

const sym=Symbol("mykey1")

const game= new Object()// singleton object

//none singleton object 
let me ={
    name:"mausam",
    age:20,
    email:"mausam21@gmail.com",
    add:"murgiya",
    "full name":"mausam pariyar",
    login:true,
    lastLogin:["sunday","monday"],
    [sym]:"ma",   
}//symbol use as key 
//duita tarika lay access garna milxa aauta . use gara ra aaarko [""]use garara [] ko lai string manainxa 
// console.log(me.email);
// console.log(me["email"]);//
// console.log(me["full name"]);//yeslay . wala accept gardina tai vayra [] wala use garna parxa

// console.log(me[sym]);


// me.name="sandhya"
// console.log(me);
// Object.freeze(me)
// me.name="mausam";
// console.log(me.name);   //aba change hunna kina ki object freez vayo

// me.greeting= function(){
//     console.log("hello world");
    
// }
// me.greeting2=function () {
//     console.log(`its me ,${this.name}`);
// }

// console.log(me.greeting());
// console.log(me.greeting2());



//nestrd object

// const real ={
//     man:{
//         username:{
//             fullname:{
//                 firstname:"mausam",
//                 secondname:"pariyar"
//             }
//         }
//     }
// }

// console.log(real.man.username.fullname)



// const obj1={1:"aw",2:"w"}
// const obj2={4:"wl", 7:"d"}
// const obj3={6:"aw",1:"w"}
// //multiple object lai aautai ma halni 

// const obj4=Object.assign({},obj1,obj2,obj3)

// //arko tarika 
// const obj5={...obj1,...obj2,...obj3}
// console.log(obj4);
// console.log(obj5);


const he =[
    {
        id:"1323",
        xa:232,
    },
    {
        id:"1323",
        xa:232,
        as:"qw",
    },
    {
        id:"1323",
        xa:232,
    }
]
console.log(he[1].id);


let meshe ={
    name:"mausam",
    age:20,
    email:"mausam21@gmail.com",
    add:"murgiya",
    "full name":"mausam pariyar",
    login:true,
    lastLogin:["sunday","monday"],
    [sym]:"ma",   
}
// console.log(meshe);

console.log(Object.keys(meshe));
console.log(Object.values(meshe));
console.log(Object.entries(meshe));

console.log(meshe.hasOwnProperty('add'));




























