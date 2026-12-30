// Immediteley invoke function expression(IIFE)

(function mausam() //named iife 
{
console.log(`DB connected`);

})();
//()paranthesis lay function lai rape gardini ane tespaxi aafai call hunxa 
// kina iife use garinxa kina ki global scope ko varibale lay pollution garauxa tesai lai over some garna lai we use iife


// invoke ta geryam tara telai rokna ni paryo ; use garna parxa end garna lai 
// tespaxi nai bala hamle aarko iife use garna milxa


(
    ()=>{
        console.log("mausam");
        
    }
) ()
// yedai matji ko function ma hamle ; use na gaeako vaya tyo end hunthena ane yo wala run hunthena

// yo vanda marhi ko ma mailay ; lagxaina tai vayra yo tala ko invoke hunxa pauna ane chaldina 

(
    ()=>{
        console.log("sandhya");
        
    }
) ()















