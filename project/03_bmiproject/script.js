const form=document.querySelector('form')

form.addEventListener('submit',function(e){
    e.preventDefault();
    const result=document.querySelector('#result')
const height=parseInt(document.querySelector('.height').value)
const weight=parseInt(document.querySelector('.weight').value)
    console.log(e);
    
    if (height==''||isNaN(height)||height<=0) {
        result.innerHTML=`enter proper data`
    }
  else if (weight==''||isNaN(weight)||weight<=0) {
            result.innerHTML=`enter proper data`

  }
  else{
    const bmi=(weight/((height*height)/10000)).toFixed(2)
    result.innerHTML=`Your bmi is <span>${bmi}</span>`;
  }
})