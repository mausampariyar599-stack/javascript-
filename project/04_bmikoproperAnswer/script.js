// [PAST MISTAKE FIX 7]: Euta element select garna querySelector() use garne.
// querySelectorAll() le Array jasto NodeList dinchha, jasma sidhai .addEventListener() chaldaina.
const form = document.querySelector('form');

// [PAST MISTAKE FIX 8]: 'submit' event sadhai <form> ma lagauchha, <button> ma hoina.
// Yadi button ma lagaune ho bhane 'click' event use garnuparchha.
form.addEventListener('submit', function (e) {

  // [PAST MISTAKE FIX 9 - VERY IMPORTANT]:
  // Form submit huda browser le default rupma data server ma pathauna page refresh garchha.
  // Yo line le tyo refresh rokchha, natra input value afai erase hunchha ra output dekhidaina.
  e.preventDefault();

  // [COMMON TRAP 4]: Height ra Weight ko value sadhai event listener BHITRA nai linu parchha.
  // Yadi bahira (mathi) lekhyo bhane page khulda ko khali value ("") matra store hunchha.
  
  // [PAST MISTAKE FIX 10]: .value le input bhitra lekheko text linchha.
  // Input bata aune value sadhai STRING ("170") hunchha, teslai number ma badalna parseFloat() use garne.
  // parseInt() bhanda parseFloat() ramro ho kinaki yesle decimal (e.g. 65.5) lai pani linchha.
  const height = parseFloat(document.querySelector('.height').value);
  const weight = parseFloat(document.querySelector('.weight').value);
  const result = document.querySelector('#result');

  // [EXPLANATION - VALIDATION]:
  // isNaN(height) -> User le number ko satta khali chhodyo wa text lekhyo bhane true hunchha.
  // height <= 0   -> 0 wa negative number (-5) halyo bhane rokchha.
  if (isNaN(height) || height <= 0) {
    result.style.color = '#e74c3c'; // Error ko lagi rato color
    result.innerHTML = 'Please enter a valid height (greater than 0)!';
  } 
  else if (isNaN(weight) || weight <= 0) {
    result.style.color = '#e74c3c';
    result.innerHTML = 'Please enter a valid weight (greater than 0)!';
  } 
  else {
    // [PAST MISTAKE FIX 11 - OPERATOR PRECEDENCE]:
    // Bracket () narakhe JS le left-to-right divide garchha ra answer 0.00 aauchha.
    // Centimeter lai Meter ma badalna 100 le, ra square huda 100*100 = 10000 le divide garne.
    // .toFixed(2) le decimal pachhi 2 ota matra ank (e.g., 24.56) rakhchha.
    const bmi = (weight / ((height * height) / 10000)).toFixed(2);

    // [EXPLANATION - CONDITIONAL LOGIC]: BMI score anusar health category chhuttaune
    let category = '';
    if (bmi < 18.5) {
      category = 'Underweight';
    } else if (bmi >= 18.5 && bmi <= 24.9) {
      category = 'Normal Weight';
    } else if (bmi >= 25 && bmi <= 29.9) {
      category = 'Overweight';
    } else {
      category = 'Obese';
    }

    // [PAST MISTAKE FIX 12]: 'const' bata banayeko variable lai 'result = ...' garera change garna mildaina.
    // HTML element bhitra naya text wa tag halna .innerHTML use garnuparchha.
    // [COMMON TRAP 5]: Backticks (` `) use garda matra ${bmi} le variable ko value linchha,
    // single (' ') wa double (" ") quotes ma ${bmi} kaam gardaina.
    result.style.color = '#2c3e50';
    result.innerHTML = `Your BMI is <span>${bmi}</span> (${category})`;
  }
});
