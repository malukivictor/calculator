// calculator build 1
// array to store calculation history
const calculationHistory = [];

// addition function
function add(num1, num2) {
    const result = num1 + num2;

    calculationHistory.push({
        operation: "addition",
        num1: num1,
        num2: num2,
        result: result
    });

    return result;
}

// subtraction function
function subtract(num1, num2) {
    const result = num1 - num2;

    calculationHistory.push({
        operation: "subtraction",
        num1: num1,
        num2: num2,
        result: result
    });

    return result;
}

// multiplication function
function multiply(num1, num2) {
    const result = num1 * num2;

    calculationHistory.push({
        operation: "multiplication",
        num1: num1,
        num2: num2,
        result: result
    });

    return result;
}

// division function
function divide(num1, num2) {
    if (num2 === 0) {
        return "cannot divide by zero";
    }

    const result = num1 / num2;

    calculationHistory.push({
        operation: "division",
        num1: num1,
        num2: num2,
        result: result
    });

    return result;
}

// examples
console.log(add(10, 10));
console.log(subtract(20, 10));
console.log(multiply(5, 2));
console.log(divide(100, 10));

// displaying the calculation history
console.log("Calculation History:");

calculationHistory.forEach((calculation, index) => {
    console.log(
        `${index + 1}. ${calculation.operation}: ` +
        `${calculation.num1} and ${calculation.num2} = ${calculation.result}`
    );
});