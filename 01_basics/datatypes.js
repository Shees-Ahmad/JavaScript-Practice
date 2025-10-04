"use strict"; // treat the code as strict mode. treat all js code as ES6 code by default, new versions of JavaScript.


alert(3 + 4); // we are using node.js, not browser, so this will not work. Use console.log instead.
// primitive datatypes 

// code readability should be high

// Number =>  2 to the power of 53 - 1
// BigInt =>
// String => "Hello, World!"
// Boolean => true or false
// Null => standalone value ,absence of value
// Undefined => variable that has been declared but not assigned a value
// Symbol => unique and immutable value, often used as object property keys


// objects 


// 7 types: string, number, boolean, null, undefined, symbol, bigint


let string = "Hello, World!";
let number = 42;
let boolean = true;
let nullValue = null;
let undefinedValue;
let symbolValue = Symbol('unique');
let bigintValue = BigInt(9007199254740991);

console.log(typeof string); // "string"
console.log(typeof number); // "number"
console.log(typeof boolean); // "boolean"
console.log(typeof nullValue); // "object" (this is a known JavaScript quirk)
console.log(typeof undefinedValue); // "undefined"
console.log(typeof symbolValue); // "symbol"
console.log(typeof bigintValue); // "bigint"

// Reference datatypes (Non Primitive datatypes)
// 3 types: object, array, function

let ob = {
  name: "Shees",
  age: 21,
  isStudent: true,
}

let arr = [1, 2, 3, 4, 5];
function greet(name) {
  return `Hello, ${name}!`;
}

console.log(typeof ob); // "object"
console.log(typeof arr); // "object" (arrays are a type of object in JavaScript)
console.log(typeof greet); // "function"