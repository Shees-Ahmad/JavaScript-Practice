const accontId = "12345"
const accountName = "Shees Ahmad"
let accountEmail = "sheesahmad.me@gmail.com"
var accountBalance = 1000.50
accuntCity = "Lahore"
let accountState;

accountEmail = "aliah@gmail.com"
accountBalance = 121212
accountCity = "Karachi" // allowed, as accuntCity is not declared with const


// accontId = "45" // not allowed, as accontId is a constant

/*
 Prefer not to use var for variable declarations as it has function scope and can lead to unexpected behavior.
 Use let for variables that may change and const for constants that should not change.
*/


console.table([accountName, accountEmail, accountBalance, accuntCity, accountState]);
