/*                              exercise 1
Declare three variables using var , let , and const to store your favorite number. 
Attempt to reassign each to a new number and log the results using a built- in function. 
Then, try redeclaring a variable with var and let in the same scope and observe the behavior.*/

var num1 = 7;
let num2 = 7;
const num3 = 7;

num1 = 42;
num2 = 42;
// num3 = 42; // This will throw an error

console.log(num1); 
console.log(num2); 
console.log(num3); 

var num1 = 100;
console.log(num1);

/*                              exercise 2 
Create a function scopeDemo that declares a var variable and a let variable inside it. 
Inside a nested if block, declare another let variable with the same name as the one in the function.
Log all variables inside and outside the if block, then attempt to log them outside the function.*/

function scopeDemo() {
    var a = 10;
    let b = 20;
    console.log("Inside function, before if: a =", a, ", b =", b);

    if (true) {
        let b = 30;
        console.log("Inside if block: a =", a, ", b =", b);
    }

    console.log("Inside function, after if: a =", a, ", b =", b);
}

scopeDemo();
// The following lines will throw ReferenceError because a and b are not defined outside the function
// console.log(a);
// console.log(b);

/*                              exercise 3
Write a program that uses a for loop to iterate from 1 to 5. For each number, check if it’s even using the modulo operator.
If even, log it multiplied by 2; if odd, log it as is. Use a built-in function to display results.*/

for (let i = 1; i <= 5; i++) {
    if (i % 2 === 0) {
        console.log(i * 2);
    } else {
        console.log(i);
    }
}

/*                              exercise 4
Create three functions to calculate the square of a number: a function declaration, 
a function expression, and an arrow function. Log the result of each for a given input.
Then, create an Immediately Invoked Function Expression (IIFE) that logs a message immediately.*/

// Function declaration
function squareDecl(n) {
    return n * n;
}

// Function expression
const squareExpr = function(n) {
    return n * n;
};

// Arrow function
const squareArrow = n => n * n;

const input = 5;
console.log(squareDecl(input));
console.log(squareExpr(input));
console.log(squareArrow(input));

// IIFE
(function() {
    console.log("This message is from an IIFE!");
})();

/*                              exercise 5
Write a function createGreeting that takes a name parameter and an optional greeting parameter with a default value. 
Return a greeting string and log it for two test cases: one using the default greeting and one with a custom greeting.*/

function createGreeting(name, greeting = "Hello") {
    return `${greeting}, ${name}!`;
}

console.log(createGreeting("Abebe")); // Default greeting
console.log(createGreeting("Bekele", "Hi")); // Custom greeting

/*                              exercise 6
Create an object user with a name property and a sayHi method that logs a greeting using this. 
Call sayHi as a method, then assign it to a variable and call it separately. 
Rewrite sayHi as an arrow function and repeat the process.*/

// Using regular function
const user = {
    name: "Olaf",
    sayHi: function() {
        console.log(`Hello, my name is ${this.name}`);
    }
};

user.sayHi(); // 'this' refers to user

const greet = user.sayHi;
greet(); // 'this' is undefined or global object

// Using arrow function
const userArrow = {
    name: "Olaf",
    sayHi: () => {
        console.log(`Hello, my name is ${this.name}`);
    }
};

userArrow.sayHi(); // 'this' does not refer to userArrow

const greetArrow = userArrow.sayHi;
greetArrow(); // 'this' is not userArrow

/*                              exercise 7
Create a function createStudent that takes a name and grades (an array) and returns an object
with those properties and a getAverage method. Use a built-in function to calculate the average
grade and log the object and its average.*/

function createStudent(name, grades) {
    return {
        name,
        grades,
        getAverage() {
            return this.grades.reduce((sum, g) => sum + g, 0) / this.grades.length;
        }
    };
}

const student = createStudent("Sara", [90, 85, 92, 88]);
console.log(student);
console.log("Average grade:", student.getAverage());

/*                              exercise 8
Write a function processInput that takes a value (string or array) and a callback function. 
Return an object with the original input and the callback result. 
Test with a string (convert to uppercase) and an array (double each value).*/

function processInput(value, callback) {
    return {
        input: value,
        result: callback(value)
    };
}

// Test with a string (convert to uppercase)
const stringResult = processInput("hello", str => str.toUpperCase());
console.log(stringResult);

// Test with an array (double each value)
const arrayResult = processInput([1, 2, 3], arr => arr.map(x => x * 2));
console.log(arrayResult);

/*                              exercise 9
Write a function createListItem that takes a string and returns an HTML <li> string. 
Write another function createList that takes an array of strings, uses a built-in function to create <li> elements, 
and joins them into an <ul> string. Log the result.*/

function createListItem(str) {
    return `<li>${str}</li>`;
}

function createList(arr) {
    return `<ul>${arr.map(createListItem).join('')}</ul>`;
}

const items = ["Apple", "Banana", "Cherry"];
console.log(createList(items));

/*                              exercise 10
Write three functions:
1. A closure makeCounter that returns a function incrementing a private counter.
2. A higher-order function multiplyBy that returns a function multiplying by a factor.
3. A recursive function sumToN that sums numbers from 1 to n . Log the results of each function.*/

// 1. Closure makeCounter
function makeCounter() {
    let count = 0;
    return function() {
        count++;
        return count;
    };
}

const counter = makeCounter();
console.log(counter()); // 1
console.log(counter()); // 2

// 2. Higher-order function multiplyBy
function multiplyBy(factor) {
    return function(num) {
        return num * factor;
    };
}

const double = multiplyBy(2);
console.log(double(5)); // 10

// 3. Recursive function sumToN
function sumToN(n) {
    if (n <= 1) return n;
    return n + sumToN(n - 1);
}

console.log(sumToN(5)); // 15