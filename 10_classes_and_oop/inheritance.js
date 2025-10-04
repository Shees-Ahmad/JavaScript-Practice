class User {
    constructor(username) {
        this.username = username
    }

    logMe(){
        console.log(`USERNAME is ${this.username}`)
    }
}

class Teacher extends User {
    constructor(username, email, password) {
        super(username)
        this.email = email;
        this.password = password;
    }

    addCourse(){
        console.log(`A new course was added by ${this.username}`)
    }
}

const Shees = new Teacher("Shees", "shees@teach.edu", "526")
Shees.addCourse()

const Ali = new User("Ali")
Ali.logMe()

console.log(Shees === Ali) // false
console.log(Shees === Teacher) // false
console.log(Shees === User) // false
console.log(Shees instanceof User) // true
console.log(Shees instanceof Teacher) // true
console.log(Ali instanceof User) // true
console.log(Ali instanceof Teacher) // false
