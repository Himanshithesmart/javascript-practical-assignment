 // ===============================
// SECTION 1: Primitive Data Types
// ===============================

// 1. Program that takes a string and prints its length
let str = "JavaScript";
console.log("1. Length of string:", str.length);


// 2. Function that checks if a value is a number
function checkNumber(value){
    return typeof value === "number";
}

console.log("2. checkNumber(25):", checkNumber(25));
console.log("   checkNumber('25'):", checkNumber("25"));


// 3. Convert string "123" into number 123
let stringValue = "123";
let numberValue = Number(stringValue);

console.log("3. Converted number:", numberValue);


// 4. Compare two numbers
let a = 10;
let b = 20;

if(a > b){
    console.log("4. Greater");
}
else if(a < b){
    console.log("4. Smaller");
}
else{
    console.log("4. Equal");
}


// 5. Join first name and last name
let firstName = "Rahul";
let lastName = "Sharma";

let fullName = firstName + " " + lastName;

console.log("5. Full Name:", fullName);



// ===============================
// SECTION 2: Functions
// ===============================

// 1. Function expression to add two numbers
let add = function(x, y){
    return x + y;
};

let num1 = Number(prompt("Enter first number"));
let num2 = Number(prompt("Enter second number"));

console.log("1. Addition Result:", add(num1, num2));


// 2. Function and arrow function for square

function square(n){
    return n * n;
}

let number = Number(prompt("Enter number for square"));

console.log("2. Square using function:", square(number));

// Arrow function
let squareArrow = (n) => n * n;

console.log("   Square using arrow function:", squareArrow(number));


// 3. Lambda function to check even or odd
let checkEvenOdd = (n) => {
    if(n % 2 === 0)
        console.log("3. Number is Even");
    else
        console.log("3. Number is Odd");
};

let evenOdd = Number(prompt("Enter number to check Even/Odd"));
checkEvenOdd(evenOdd);


// 4. Temperature conversion

function celsiusToFahrenheit(c){
    return (c * 9/5) + 32;
}

function fahrenheitToCelsius(f){
    return (f - 32) * 5/9;
}

console.log("4. 25°C to Fahrenheit:", celsiusToFahrenheit(25));
console.log("   77°F to Celsius:", fahrenheitToCelsius(77));


// 5. Convert function to arrow function

// Original function
function multiply(a,b){
    return a*b;
}

// Arrow function
let multiplyArrow = (a,b) => a*b;

console.log("5. Multiply result:", multiplyArrow(5,4));