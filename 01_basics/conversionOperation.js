
// Conversion Operation in JavaScript

// Converting a number to a string
let score = 44

let numScore = Number(score);
// console.log(numScore); // 44
// console.log(typeof numScore); // "number"

// Converting a number to a string
// This will convert the number to a string representation.
let point = 44.5

let strPoint = String(point);
// console.log(strPoint); // "44.5"
// console.log(typeof strPoint); // "string"

// Converting a number to a boolean
// This will result in true because any non-zero number is considered true in JavaScript.
let isPassed = 1

let boIsPassed = Boolean(isPassed);
// console.log(boIsPassed); // true
// console.log(typeof boIsPassed); // "boolean"



// Converting a string to a number
// This will result in NaN (Not a Number) because "Shees" cannot be converted to a number.
let name = "Shees"

let lastName = Number(name);
// console.log(lastName); // NaN (Not a Number)
// console.log(typeof lastName); // "number"



let blue = null

let yesBlue = Number(blue);
// console.log(yesBlue); // 0 (null is converted to 0)
// console.log(typeof yesBlue); // "number"


let notDefined;
let yesNotDefined = Number(notDefined);
// console.log(yesNotDefined); // NaN (undefined is converted to NaN)


// **************Operation***************

let num = 10;
let negNum1 = -num; // Negation operation
// console.log(negNum1); // -10

// console.log(2 + 3); // Addition operation
// console.log(5 - 2); // Subtraction operation
// console.log(4 * 5); // Multiplication operation
// console.log(20 / 4); // Division operation
// console.log(5 % 2); // Modulus operation (remainder of division)
// console.log(2 ** 3); // Exponentiation operation (2 raised to the power of 3)
// console.log(10 + 5 * 2); // Mixed operations (multiplication before addition)

// String concatenation
// This will concatenate the two strings.
let str = "Hello"
let str2 = " Shees"
let str3 = str + str2
// console.log(str3); // "Hello Shees" (String concatenation)


// console.log("2" + 3); // "23" (String concatenation, number is converted to string)
// console.log(3 + "2"); // "32" (String concatenation, number is converted to string)
// console.log("2" + 3 + 3); // "233" (String concatenation, number is converted to string)
// console.log(2 + 3 + "2"); // "52" (String concatenation, number is converted to string)
// console.log("2" - 3); // -1 (String is converted to number, subtraction operation)
// console.log("2" * 3); // 6 (String is converted to number, multiplication operation)
// console.log("2" / 3); // 0.6666666666666666 (String is converted to number, division operation)
// console.log("2" % 3); // 2 (String is converted to number, modulus operation)
// console.log("2" ** 3); // 8 (String is converted to number, exponentiation operation)


// defferent between prefix and postfix increment
// Prefix increment: increments the value before using it
// Postfix increment: increments the value after using it
let gameCount = 55;
// ++gameCount; // Increment operation
gameCount++; // Increment operation
// console.log(gameCount); 


console.log(+true); // 1 (Boolean true is converted to number 1)
console.log(+false); // 0 (Boolean false is converted to number 0)


let num1, num2, num3
num1 = num2 = num3 = 2 + 2;
// console.log(num1); // 4
// console.log(num2); // 4
// console.log(num3); // 4

let gameCounter = 100

gameCounter++; // Postfix increment
//++gameCounter; // Prefix increment
console.log(gameCounter); // 101 (Postfix increment, value is incremented after this line)