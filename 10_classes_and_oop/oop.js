// const user = {
//     username: "Shees",
//     email: "shees.me@gmail.com",
//     loginCount: 32,
//     signedIn: true,
    
//     getUserInfo: function(){
//         console.log(`
//         Username is ${this.username}
//         Email is ${this.email}
//         Login count is ${this.loginCount}
//         Signed in is ${this.signedIn}
//         `);
//         // console.log(this);
//     }
    
// }
// console.log(user.username);
// console.log(user.getUserInfo());
// // console.log(this);


// const promiseOne = new Promise(function(resolve, reject){}); // new keyword is a constructor function

function User(username, email, isLoggedIn){
    this.username = username;
    this.email = email;
    this.isLoggedIn = isLoggedIn;

    this.greeting = function(){
        console.log(`Hello ${this.username}`);
    }
    return this; // return the object
}


// constructor function humy har bar ek new copy bana k dyta hy
// new keyword k sath call krty hain
const userOne = new User("Shees", "shees.me@gmail.com", true);
const userTwo = new User("Chai", "chai@gmail.com", false);

console.log(userOne.constructor);