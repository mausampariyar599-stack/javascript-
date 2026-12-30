

// for (let i = 0; i < 10; i++) {
//     const element = i;
//     console.log(element);
    
// }

for (let i = 1; i < 5; i++) {
    const element = i;
    if (element==3) {
        // console.log(`Value is detected ${i}`);
        break;
    }
    // console.log("Value is",i);
    
}
// value paya se ni continue garxa loop rokdina tara break ma chai tyo execute banda garxa
for (let i = 1; i < 5; i++) {
    const element = i;
    if (element==3) {
        // console.log(`Value is detected ${i}`);
        continue;
    }
    // console.log("Value is",i);
    
}

let man=1
while (man<5) {
    // console.log("mauam");
    man=man+1;
}





const mausam=[1,3,5,7,88]
// console.log(mausam.length);

for (let i = 0; i < mausam.length; i++) {
    const element = mausam[i];
    // console.log(element);
    
}


let myArr=["mausam","sandhya","pariyar"]
let myAr=0
while (myAr<myArr.length) {
    // console.log(`My name is ${myArr[myAr]}`);
myAr=myAr+1
}



// ++++++++++++++++ for of loop +++++++++++++++++++++
 const arr= [1,2,3,4,5,6,7,8]
for (const num of arr) {
    // console.log(num);
    
}


const greeting="hello"
for (const greet of greeting) {
    // console.log(`say ${greet}`);
    
}

// maps array jastai hunxa tara itteration hunxa  yo chai aauta object ho ,no duplicate value unique pair  
// auta vanko unique value hunxa no repetance ane jun ordder ma halyo tai ma aauxa 

const map= new Map()
map.set("NEP","Nepal")
map.set("EN","England")
map.set("IR","Iran")
map.set("","")
map.set("NEP","Nepal")
// console.log(map);

// Map(4) {
//   'NEP' => 'Nepal',
//   'EN' => 'England',
//   'IR' => 'Iran',
//   '' => ''
// }
// repeat vayako lai count gardina
// map lai loop ma 

for (const key of map) {
    // console.log(key);ss

}
// array ko form ma aauxa nai vani
// [ 'NEP', 'Nepal' ]
// [ 'EN', 'England' ]
// [ 'IR', 'Iran' ]
// [ '', '' ]



for (const [key,value] of map) {
    // console.log(key,value);
    
}
// output
// NEP Nepal
// EN England
// IR Iran


// ++++++++++++== for in +++++++++++++++

const MyObject={
    js:"javascript",
    CPP:"c++",
}
for (const key in MyObject)  {
// console.log(`${key} is ${MyObject[key]}`);

    
}
// js is javascript
// CPP is c++

// const programming =["js","php","python"]

// for (const key in programming) {
  
//   console.log(`${key}is ${programming[key]}`);
    
    
// }
// 0is js
// 1is php
// 2is python


// for each

// const programming =["js","php","python"]
// programming.forEach(
//     (value)=>{
//         console.log(value);
        
//     }
// )

// programming.forEach((value,index,arr)=>{
//     // console.log(value,index,arr);
    
// })

const MyCoding=[
    {
        language:"javascript",
        fileName:"js"
    },
    {
        language:"c++",
        fileName:"cpp"
    },
    {
        language:"python",
        fileName:"py"
    },
]

MyCoding.forEach((item)=>
{
    // console.log(item);
    // console.log(`File name is ${item.fileName}`);

    
})

// for each lay array bata sab excess ta garxa tara return gardina
// tai vayra return use garna lai filter use garinxa


const Mynum=[1,2,3,4,5,6,7,8,9,10]

const Result=Mynum.filter((num)=>{
   return num>6;
})
// console.log(Result);



const Newnum=[1,2,3,4,5,6,7,8,9,10]
Newnum.forEach((item)=>{
    if (item>6) {
            // console.log(item)
    }
})



const book=[
    {
        bookName:"man",
        Genre:"Space" ,publish:1990
    },
    {
        bookName:"execution",Genre:"Science" ,publish:1920
    },
    {
        bookName:"wild",Genre:"animal" ,publish:1992
    },
    {
        bookName:"manInspace",Genre:"Space" ,publish:1324
    },
]

let NewBook=book.filter((Book)=>Book.Genre==='Space'

//     {
// if ((Book.Genre==="Space")
// ) {
//     console.log(Book);
    
// }
// }
)
// console.log(NewBook);


NewBook=book.filter((Book)=>{
    return Book.publish>1920;
})
// console.log(NewBook);








// malai aauta company lay data base bat a aayao data haru lai select garasii rakh vany  gaea


let human={
    bone:230,leg:2,tail:0
}
let animal={
    bone:231,leg:4,tail:1
}
let fish={
    bone:123,leg:0,tail:1
}
// console.log(`Human have:`);

for (const key in fish,animal,human) {
//   console.log(`${human[key]}`);//230,2,0
// console.log(key);//bone ,leg,tail

//   console.log(`${key}:fish_${fish[key]}   :Animal_${animal[key]}:    Human_${human[key]}`);
  
  
}

//   console.log(`Human bone are ${human.bone}`);

// reduce cart ko total value lai add garda use hunxa 

const arry=[2,3,4,5]

const total=arry.reduce((acc,current)=>{
    // console.log(`Accumulator:${acc} and current value is${current}`);
    // return acc + current
})
// console.log(`total is : ${total}`);

// Accumulator:2 and current value is3
// Accumulator:5 and current value is4
// Accumulator:9 and current value is5
// total is : 14

const course=[
    {
        itemName:"Jscourse",
        price:2999
    },
    {
        itemName:"Javacourse",
        price:3999
    },

    {
        itemName:"cppcourse",
        price:2000
    },
]

// const totalPrice= course.reduce((acc,current)=>
// {
// console.log(`Accumulator${acc.price} and current ${current.price}`);
// return acc+current.price
// })
// console.log(`total is ${totalPrice}`);



const totalPrice= course.reduce((acc,current)=>acc+current.price,0)
console.log(totalPrice);








