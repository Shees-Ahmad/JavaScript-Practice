// Immediately Invoked Function Expressions (IIFE)
// Defination (simple words me):
// IIFE ek aisa function hai jo likhne ke saath hi execute ho jata hai, aur aksar private scope banane ke liye use hota hai.
/*Fayda:

Global scope me variables ko ganda nahi karta (pollution avoid hota hai).

Code ka apna private scope ban jata hai. */


(function chai() {
    // named IIFE
    console.log("DB CONNECTED")
})(); // IIFE function ko end karny ky liye semicolon lgana zaroori hai

( (name) => {
    // Simple IFFE without named   
    console.log(`DB CONNECTED TWO ${name}`)
})("Shees"); // Output DB CONNECTED TOW Shees