// function as a method in an object | Object main this Work kar raha hia
const user = {
    username: "Shees",
    price: 999,
    wellcomMessage: function(){
        console.log(`${this.username}, Wellcome to Website`)
        // console.log(this)
    }
}
// user.wellcomMessage()
// user.username = "Tahir";
// user.wellcomMessage()

// console.log(this) // Output empty curly brackets

// function chai(){
//     let username = "Shees";
//     console.log(this.username) // Output undefined
// }
// chai() // Call this function

// Variable main function ko is tarha likha jata hai
// const chai = function (){
//     let username = "Shees";
//     console.log(this.username) // Output undefined
// }
// chai()



// const myChai = () => {
//     let username = "Shees";
//     console.log(this.username) // Output undefined
// }
// myChai()

// Arrow function in variable
// const addTwo = (num1, num2) => {
//     return num1 + num2  // curly Brackets main return keyword lazmi likhna hota hia
// }
// console.log(addTwo(4, 5)) // Output 9

// Implicit return (arrow function with single expression body)
// const addTwo = (num1, num2) => num1 + num2
// const addTwo = (num1, num2) => (num1 + num2) // parentheses main return keyword nahi likhna parhta
// console.log(addTwo(3,  5)) // Output 8

const objArrFun = () => ({username: "Shees"}) // Arrow function mian object ko return karny ky liye us ko parentheses main rakhna hi pary ga
console.log(objArrFun())