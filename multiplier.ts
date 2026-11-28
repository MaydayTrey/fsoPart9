const multiplication = (a, b, printText) => {
    console.log(printText, a * b)
}

multiplication(3, 2, 'The result of multiplying 3 and 2 is: ');


type Operation = 'multiply' | 'add' | 'divide';

const calculator = (a: number, b: number, op: Operation) => {
  if (op === 'multiply') {
    return a * b;
  } else if (op === 'add') {
    return a + b;
  } else if (op === 'divide') {
    if (b === 0) return 'can\'t divide by 0!';
    return a / b;
  }
}