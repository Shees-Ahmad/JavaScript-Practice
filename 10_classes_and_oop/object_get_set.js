const User = {
    _email: 's@shees.me',
    _password: 'abx',


    get email(){
        return this._email.toUpperCase()
    },
    set email(value){
        this._email = value
    }
}

const tea = Object.create(User)
console.log(tea.email);
