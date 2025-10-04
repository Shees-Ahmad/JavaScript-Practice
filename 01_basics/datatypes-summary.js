// there are two types of data types in JavaScript

// Primitive Data Types in JavaScript

// 7 types: string, number, boolean, null, undefined, symbol, bigint

const score = 100
const scoreValue = 100.5
const isPassed = true;
const noValue = null;
const notDefined = undefined;
const uniqueSymbol = Symbol('unique');

const id = Symbol('123'); // unique and immutable value, often used as object property keys
const anotherId = Symbol('123'); // even though the description is the same, these are different symbols

// console.log(id === anotherId); // false, symbols are unique


const bigIntValue = BigInt(9007199254740991); // BigInt for large integers
// JavaScript is a dynamically typed language, meaning variables can hold values of any type without explicit type declaration.


// Reference Data Types (Non Primitive Data Types)
// 3 types: object, array, function

const heros = ["Superman", "Batman", "Spiderman"]; // Array is a type of object

const objContactInfo = {
  name: "Shees",
    age: 21,
    isStudent: true,
};

const myFunction = function greet(name) {
  return `Hello, ${name}!`;
}
// console.log(myFunction("Shees")); // "Hello, Shees!"

// console.log(typeof myFunction); // "function"
// console.log(typeof heros); // "object" (arrays are a type of object in JavaScript)
// console.log(typeof objContactInfo); // "object"

// console.log(typeof bigIntValue); // "bigint"
// console.log(typeof uniqueSymbol); // "symbol"

// console.log(typeof noValue); // "object" (this is a known JavaScript quirk)


// #################### Table 20 Typeof Operators Results ####################
// https://262.ecma-international.org/5.1/#sec-11.4.3

// Undefined                       "undefined"
// Null                            "object" (this is a known JavaScript quirk)
// Boolean                         "boolean"
// Number                          "number"
// BigInt                          "bigint"
// String                          "string"
// Symbol                          "symbol"
// Object                          "object"
// Array                           "object" (arrays are a type of object in JavaScript)
// Function                        "function"
// Object (including arrays and functions) "object" (arrays are a type of object in JavaScript)
// #################### End of Table 20 Typeof Operators Results ####################



// Stack (Primitive) , Heap (Reference, Non Primitive) , and Memory Management in JavaScript
// jab bhi Stack mein koi primitive datatype store hota hai, toh uska value directly store hota hai.
// jab bhi Heap mein koi reference datatype store hota hai, toh uska address ya reference

let myYoutubeChannel = "Shees Ahmad";

let anotherName = myYoutubeChannel
anotherName = "SheesStudio"

// console.log(anotherName) // "SheesStudio" because reference datatypes are copied by reference, not by value.
// // jab bhi primitive datatype store hota hai, toh uska value directly store hota hai
// console.log(myYoutubeChannel) // "Shees Ahmad" because primitive data types are copied by value, not by reference.
// // jab bhi reference datatype store hota hai, toh uska address ya reference store hota hai
// // isliye jab bhi reference datatype ko change karte hain, toh uska value change hota hai, lekin primitive datatype ko change karne se uska value change nahi hota.

let userOne = {
    userEmail: "user@gmail.com",
    payPak: "123foruser"
}

let userTwo = userOne; // userTwo is a reference to the same object as userOne but not a copy of it.
userTwo.userEmail = "two@gmail.com"; // changing the value of userTwo will also change the value of userOne because they both point to the same object in memory.

console.log(userOne.userEmail);
console.log(userTwo.userEmail);