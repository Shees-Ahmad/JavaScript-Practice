function sayMyName() {
  console.log("S");
  console.log("h");
  console.log("e");
  console.log("e");
  console.log("S");
}

// sayMyName()

// function addTwoNumbers(num1, num2) {
//     console.log(num1 + num2);
// }


function addTwoNumbers(num1, num2) {
    let result = num1 + num2;
    return result;
    // console.log("Shees"); This console is not working because after return in function console is not excitute
}

// function addTwoNumbers(num1, num2) {
//     return num1 + num2
// }

const result = addTwoNumbers(2, 3)
// console.log("Result: ", result)

// function logginUserMessage(username){
//   if(username === undefined){
//     console.log("Please enter a username");
//     return
//   }

//   return `${username}, just logged in`
// }
function logginUserMessage(username){
  if(!username){
    console.log("Please enter a username");
    return
  }

  return `${username}, just logged in`
}

// console.log(logginUserMessage("Shees"))
// console.log(logginUserMessage("")) // empty string
// console.log(logginUserMessage()) // without any value 


// Shoping Cart E-commarce Website
function calculateCartPrice(...num1){ // Rest Operator ...
  return num1
}
// console.log(calculateCartPrice(200, 400, 500, 2300))


const user = {
  username: "Shees",
  price: 1999
}

// function handleObject(anyobject){
//   console.log(`username is ${anyobject.username} and Price is ${anyobject.price}`);
// }
// // handleObject(user);
// handleObject({
//   username: "Ahmad",
//   price: 499
// });

const myNewArray = [200, 300, 400, 500]

// function acceptArray(newarry){
//   console.log(newarry[1]);
// }
// acceptArray(myNewArray);

function returnSecondValue(getArray){
  return getArray[2]
}
// console.log(returnSecondValue(myNewArray))
console.log(returnSecondValue([200, 400, 500, 600]))