// if

// const isUserLoggedIn = true
// const temperature = 40

// if (temperature === 39 ){
//     console.log("less than 50")
// } else {
//     console.log("temperature is greater than 50")
// }
// 3 != 2
// <, >, <=, ==, !=, ===

// const score = 15;
 // Multiple Conditions
// if(score >= 180){
//     const power = "fly";
//     console.log(`user power ${power} because score is ${score}`)
// } else if (score >= 150){
//     const power = "Jump";
//     console.log(`user power ${power} because score is ${score}`)
// } else if (score >= 100) {
//     const power = "Run Fast";
//     console.log(`user power ${power} because score is ${score}`)
// } else if (score >= 50){
//     const power = "Take a Rest";
//     console.log(`user power ${power} because score is ${score}`)
// } else {
//     const power = "GameOver";
//     console.log(`user ${power} because score is ${score} less than 50`)
// }

// shorthand nutation this code is very unreadable don't use this code 
// const balance = 1000;
// if (balance > 500) console.log("test pass"), console.log("test2");

const userLoggedIn = true;
const debitCard = true;
const loggedInFromGoogle = false;
const loggedInFromEmail = false;

if (userLoggedIn && debitCard) {
    console.log("Allow to buy course");
} else {
    console.log(`You are not eligible to buy courses because your Card is ${debitCard}`)
}
if (loggedInFromGoogle || loggedInFromEmail) { // || ya to loggedIn google se kar lo ya to Email se 
    console.log("you are logged in")
}