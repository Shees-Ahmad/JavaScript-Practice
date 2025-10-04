function User(email, password) {
    this._email = email
    this._password = password

    Object.defineProperty(this, "email", {
        get: function() {
            return this._email.toUpperCase() // private variable
        },
        set: function(value) {
            this._email = value
        }
    })
    Object.defineProperty(this, "password", {
        get: function() {
            return this._password.toUpperCase() // private variable
        },
        set: function(value) {
            this._password = value
        }
    })

}
const shees = new User("shees@sh.com", "abx")
console.log(shees.password);
console.log(shees.email);