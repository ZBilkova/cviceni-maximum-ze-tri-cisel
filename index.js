const max3 = (number1, number2, number3) => {
  if ((number1 >= number2) && (number1 >= number3)) {
    return number1;
  } else if ((number2 >= number1) && (number2 >= number3)) {
    return number2;
  } else if ((number3 >= number1) && (number3 >= number2)) {
    return number3;
  }
};

document.body.innerHTML += `
<h1>Týden-06 v kurzu JavaScript 1: cvičení Maximum ze tří čísel</h1>
<p>Nejvyšší zadané číslo je ${max3(2, 2, 1)}.<p>
`;
