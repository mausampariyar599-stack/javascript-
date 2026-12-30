/*console.log("2">1);


console.log(null==0);
console.log(null>0);
console.log(null<=0);
// null>= <= ma compiler lay differently work garxa null lai 0 manxa tara <,>,== ma chai null jo manxa
*/
console.log("2"===2);
// ===yeslay data type ni chech garxa with out conversion
/*
primitive and non primitive data type
primitive string ,number,bigint,boolean,null, undefine 
non primitive : object ,array , function ;


*/


// stack (primitive). heap (non primitive).....memeroy ko kura ho 
// stack it only copy the content of another when we change the value the value changes 
let firstname ="masuam";
let anothername= firstname;
anothername = "sandhya ";
console.log(anothername);
console.log(firstname);

// heap it take reference not copy the content of another second ko lai change garea first ko ni change hunxa 

let obj ={
    fname: "Mausam",
    age :20
}

let obj2=obj;

obj2.fname="sandhya"
console.log(obj);
console.log(obj2);


// stack copy ho eak mathi aarko rakhinxa copy value change garna milxa heap aauta reference value ho aauta cointener manam 
// juna ma reference lara garako hunxam eg a ko reference layra b garayam ane b ma change garam vani b ko ni hunxa 









