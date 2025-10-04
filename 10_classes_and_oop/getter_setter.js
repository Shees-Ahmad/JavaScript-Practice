class User {
    constructor(email, password) {
        this.email = email
        this.password = password
    }

    get email() {
        return this._email.toUpperCase() // private variable
    }
    set email(value) {
        this._email = value
    }

    get password() {
        return `${this._password}***` // private variable
    }
    set password(value) {
        this._password = value
    }
}
const shees = new User("s@shees.me", "abx")
console.log(shees.password);
console.log(shees.email);