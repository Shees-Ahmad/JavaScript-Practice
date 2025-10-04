// var c = 300; // don't use var 
let a = 500;

if (true) {
  let a = 10;
  const b = 20;
//   console.log(`INNER: `, a);
}

// console.log(a);
// console.log(b);
// console.log(c);


// function one(){
//     const username = "Shees"
    
//     function two(){
//         const website = "Youtube";
//         console.log(username);
//     }
//     // console.log(website) // Scope Error

//     two()
// }
// one()

if(true){
    const username = "Shees";

    if(username === "Shees"){
        const website = " youtube";
        console.log(username + website)
    }
    // console.log(website)  // Scope Error
}

// console.log(username) // Scope Error



// ++++++++++++++++ Intresting +++++++++++++++

function addOne(num){
    return num + 1
}
console.log(addOne(2))


const addTwo = function(num){
    return num + 2
}
console.log(addTwo(2))