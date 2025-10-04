class User {
    constructor(username) {
        this.username = username
    }

    logMe(){
        console.log(`Username: ${this.username}`);
    }

    static createId(){
        return `123`
    }
}

const Shees = new User("Shees");
// console.log(Shees.createId());

class Teacher extends User {
    constructor(username, email) {
        super(username, email)
        this.email = email
    }
}
const iphone = new Teacher("iphone", "i@phone.com")
// iphone.logMe()
console.log(iphone.createId())