// singleton
// Object.create

// objects iterals

const mySym = Symbol("key1")


const jsUser = {
    name: "Shees",
    "full Name": "Shees Ahmad",
    [mySym]: "key1",
    age: 21,
    location: "Lahore",
    email: "shees@chatgpt.com",
    isLogin: false,
    lastLoginDays: ["Monday", "Sunday"]
}

// console.log(jsUser.email)
// console.log(jsUser["email"])
// console.log(jsUser["full Name"])
// console.log(jsUser[mySym])

jsUser.email = "shees@google.com"
// Object.freeze(jsUser)
jsUser.email = "shees@fb.com"
// console.log(jsUser)


jsUser.greeting = function(){
    console.log("Hello! js User");
}

jsUser.greetingTwo = function(){
    console.log(`Hello! js User, ${this.name}`)
}

console.log(jsUser.greeting())
console.log(jsUser.greetingTwo())