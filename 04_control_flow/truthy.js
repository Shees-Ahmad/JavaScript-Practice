const userEmail = "s@shees.com"

// if (userEmail) {
//     console.log("Got user email");
// } else {
//     console.log("Don't have user email")
// }


// falsy values

// false, 0, -0, BigInt 0n,  "", null, undefined, NaN

// truthy values 
// "0", 'false', " ", [], {}, function(){}

// const userEmailId = ""
// if (userEmailId.length == 0) {
//     console.log("Array is empty");
// }

// const emtyObj = {}

// if (Object.keys(emtyObj).length === 0) {
//     console.log("Object is empty")
// }


// Nulish Coalescing Operator (??): null undefined

let lavl1;
// val1 = 5 ?? 10 // Output 5
// val1 = null ?? 10 // Output 10
// val1 = undefined ?? 15 // Output 15
// val1 = null ?? 10 ?? 13 // Output 10
// val1 = undefined ?? null // Output null
// val1 = null ?? undefined // Output undefined
// val1 = NaN ?? null // Output NaN
// val1 = null ?? NaN // Output NaN
// val1 = "" ?? null // Output empty String
// val1 = undefined ?? true // Output true

// console.log(val1);


// Terniary Operator

// condition ? true : false

const iceTeaPrice = 100
iceTeaPrice <= 80 ? console.log("less than 80") : console.log("more than 80")