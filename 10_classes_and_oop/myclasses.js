// ES6

// class User {
//     constructor(username, email, password) {
//         this.username = username;
//         this.email = email;
//         this.password = password
//     }

//     encryptPassword(){
//         return `${this.password}abc`
//     }
//     changeUserName(){
//         return `${this.username.toUpperCase()}`
//     }
//     addEmail(){
//         return `${this.email}.com`
//     }
// }

// const shees = new User("Shees", "shees@fb", "123")

// console.log(shees.encryptPassword())
// console.log(shees.changeUserName())
// console.log(shees.addEmail())

// behind the scene

function User(username, email, password){
    this.username = username;
    this.email = email;
    this.password = password;
}
User.prototype.encryptPassword = function(){
    return `${this.password}abc`
}
User.prototype.addEmail = function(){
    return `${this.email}@git.com`
}

const ahmad = new User("Ahmad", "ahmad@", "321")
console.log(ahmad.encryptPassword())
console.log(ahmad.addEmail())