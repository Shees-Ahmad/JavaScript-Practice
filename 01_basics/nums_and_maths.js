const score = 400
// console.log(score)


const balance = new Number(100)
// console.log(balance)

// console.log(balance.toString().length)


const anotherBalance = 123.48
// console.log(anotherBalance.toFixed(2)) // ya number ko string mein convert karke 2 decimal places tak dikhata hai
// console.log(anotherBalance.toPrecision(4)) // ya number ko string mein convert karke 4 significant digits tak dikhata hai

const price = 1000000
// console.log(price.toLocaleString('en-IN')) // ya number ko Indian locale ke hisaab se format karta hai
// console.log(price.toLocaleString('en-US')) // ya number ko US locale ke hisab se format karta hai
// console.log(price.toLocaleString('en-PK')) // ya number ko Pakistani locale ke hisaab se format karta hai



//++++++++++++++++++// Maths ++++++++++++++++++//

// console.log(Math)

// console.log(Math.abs(-10)) // ya number ka absolute value return karta hai
// console.log(Math.ceil(10.1)) // ya number ko next integer mein round up karta hai
// console.log(Math.floor(10.9)) // ya number ko previous integer mein round down karta hai
// console.log(Math.round(10.4)) // ya number ko nearest integer mein round karta hai
// console.log(Math.max(10, 20, 30)) // ya numbers mein se maximum value return karta hai
// console.log(Math.min(10, 20, 30)) // ya numbers mein se minimum value return karta hai


console.log(Math.random()) // ya random number generate karta hai between 0 and 1
console.log((Math.random()*10) + 1 ) // ya random number generate karta hai between 0 and 1
console.log((Math.random()*10) + 1 ) // ya random number generate karta hai between 0 and 1

const min = 10
const max = 20

console.log(Math.floor(Math.random()*(max - min + 1)) + min) // ya random number generate karta hai between min and max