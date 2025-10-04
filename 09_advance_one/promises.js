// fetch('https:somthing.com').then().catch().finally();

// // Example Promise With Variable
// const promiseOne = new Promise(function(resolve, reject) {
//     //Do an async task
//     // DB calls, cryptography, network
//     setTimeout(function(){
//         console.log('Async task is complete');
//         resolve()
//     }, 1000)
// })

// promiseOne.then(function(){
//     console.log("Promise consumed");
    
// })

// // Example Promise Without Variable
// new Promise(function(resolve, reject){
//     setTimeout(function(){
//         console.log("Async task 2");
//         resolve()
//     }, 1000)
// }).then(function(){
//     console.log("Async 2 resolved")
// })

// const promiseThree = new Promise(function(resolve, reject){
//     setTimeout(function(){
//         resolve({username: "chai", email: "chai@example.com"})
//     }, 1000)
// })

// promiseThree.then(function(user){
//     console.log(user)
// })


// const promiseFour = new Promise(function(resolve, reject){
//     setTimeout(function(){
//         let error = true
//         if(!error){
//             resolve({username: "Shees", password: "123"})
//         } else {
//             reject('ERROR: Something went wrong')
//         }
//     }, 1000)
// })

// promiseFour.then((user) => {
//     console.log(user);
//     return user.username
// }).then((username) => {
//     console.log(username)
// }).catch(function(error){
//     console.log(error);
// }).finally(() => console.log("The promise is either resolved or rejected"))


// Example PromiseFive 
// const promiseFive = new Promise(function(resolve, reject){
//     setTimeout(function(){
//         let error = true
//         if(!error){
//             resolve({username: "JavaScrip", password: "123"})
//         } else {
//             reject('ERROR: js went wrong')
//         }
//     }, 1000)
// })

// async function consumePromiseFive() {
//     try {
//         const response = await promiseFive
//         console.log(response);
//     } catch (error) {
//         console.log(error);
//     }
// }
// consumePromiseFive()


// async Promise Example 1
// async function getMyApi() {
//     const response = await fetch('https://api.github.com/users/Shees-Ahmad')
//     const data = await response.json()
//     console.log(data);
// }
// getMyApi()

// async Promise Example 2
// async function getMyApi() {
//     try {
//         const response = await fetch('https://api.github.com/users/Shees-Ahmad')
//         const data = await response.json()
//         console.log(data);
//     } catch (error) {
//         console.log("E:", error)
//     }
// }
// getMyApi()


fetch('https://api.github.com/users/Shees-Ahmad')
.then((response) => {
    return response.json()
})
.then((data) => {
    console.log(data)
})
.catch((error) => console.log(error))