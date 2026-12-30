// scope vanako {} ho function ma ,if elsema hunxa tara object mahuni wala tyochai haina 


// let a=90;
// if (true) {
//     let a=912
//     const b=12
//     console.log("Inner:",a);
    
// }
// //global value 
// console.log(a);

//var use garea teslay scope bireha gayea ni use huntheo scope ko value haru scope under matra hunca parxa tai vayra hamle var use gardinam

//nested function and nested if 

function first (){
    let user="mausam"
    function second(){
        let website="youtube"
        // console.log(user + website);
    }
    second()
}
first()


if(true){
    let name="sandhya"
    if(name=="sandhya")
    {
        let website="insta"
        // console.log(name+" "+website);
        
    }

}


// function lekhni tarika 
//method one
function addOne(num){
    return num+1;
}
// console.log(addOne(5))

//methode 2

const addTwo = function(num){
    return num+2
}

// console.log(addTwo(23));

// ++++++++++++++++++++++++++++ this ++++++++++++++++++
//yeslay current context herxa means tyo username ra age vani lai yeslay point garar rakxa 
const user ={
    username:"mausam",
    age:45,
 context:function(){
// console.log(`${this.username}is my name and ${this.age}is my age `);
// console.log(this);
    }
}
user.context()
user.username="sandhya";
user.context();
// console.log(this);


function man(){
    let user="mausam"
    console.log(this);
    console.log(this.user);
    //function ma this use garna mildina this matra garda this vitra ko k k dekhauxa tara this.user garda undefine
    
    // jun sukya function use garea ni this use garea same dekhauxa
}
// man (); 







// +++++++++++++ arrow function +++++++++++++++++


let manma = ()=> {
    let ma="mausam"
    console.log(ma);
    
}
// manma();
 

// // const AddTwo = (num1 ,num2)=>{

// return num1+num2;
// }
// console.log(AddTwo(23,23));
// arko tarika jun react ma use hunxa


// const AddTwo = (num1 ,num2)=> (num1+num2);
// console.log(AddTwo(23,23));
// aautai line ma ni hunxa { } yo use nagara se return ni use garna pardina

const AddTwo = (num1 ,num2)=> ({username:"mausam"});
console.log(AddTwo(23,23));
// object return garda pani paranthis ma halar ajo garna parxa kina ko teslai return grna ni ( {})
// garna parxa































