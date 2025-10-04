let myName = "Shees     "

console.log(myName.truelength)



let myHero = ["thor", "spiderman"]

let heroPower = {
    thor: "hammer",
    spiderman: "sling",

    getSpiderPower: function(){
        console.log(`Spiy power is ${this.spiderman}`)
    }
}

Object.prototype.shees = function(){
    console.log(`Shees is present in all objects`)
}

Array.prototype.heyShees = function(){
    console.log(`Shees says hello`);
}

// heroPower.shees()
// myHero.shees()
// myHero.heyShees()
// heroPower.heyShees()

// inheritance

const User = {
    name: "chai",
    email: "chai@google.com"
}
const Teacher = {
    makeVideo: true
}
const TeachingSupport = {
    isAvailable: false
}
const TASupport = {
    makeAssignment: 'JS assignment',
    fullTime: true,
    __proto__: TeachingSupport
}

Teacher.__proto__ = User

// Modern Syntax
Object.setPrototypeOf(TeachingSupport, Teacher)

let anotherUserName = "ChaiAurCode   "

String.prototype.truelength = function(){
    console.log(`${this}`);
    console.log(`${this.name}`);
    console.log(`True length is: ${this.trim().length}`);
}

anotherUserName.truelength()
"Shees".truelength()
"iceTea".truelength()