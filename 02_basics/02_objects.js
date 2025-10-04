// const tinderUser = new Object()
const tinderUser = {}
tinderUser.id = "123abc"
tinderUser.name = "Shees"
tinderUser.isLoggedIn = true

// console.log(tinderUser)


const regularUser = {
    email: "regular@gmail.com",
    fullname: {
        userfullname: {
            firstname: "Shees",
            lastname: "Ahmad"
        }
    }
}

// console.log(regularUser.fullname.userfullname.firstname)

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}
const obj4 = {5: "a", 6: "b"}

// const obj3 = {obj1, obj2}

// const obj3 = Object.assign({}, obj1, obj2, obj4)


const obj3 = {...obj1, ...obj2, ...obj4}
// console.log(obj3)


const users = [ 
    {
        id: 1,
        email: "shees@ptp.com"
    },
    {
        id: 1,
        email: "shees@ptp.com"
    },
    {
        id: 1,
        email: "shees@ptp.com"
    },
]

// console.log(users[1].email)
// console.log(tinderUser)

// console.log(Object.keys(tinderUser));
// console.log(Object.values(tinderUser));
// console.log(Object.entries(tinderUser));

// console.log(tinderUser.hasOwnProperty('isLoggedIn'))


const course = {
    courseName: "Js in Urdu",
    price: "999",
    courseInstructor: "Shees Ahmad"
}

// console.log(course.courseInstructor)

// const {courseInstructor} = course
const {courseInstructor: Instructor} = course
console.log(Instructor)

// console.log(courseInstructor);

// React Format

// const navbar = ({company}) => {

// }

// navbar(company = "SheesStudio");


// JSON Format
// {
//     "name": "Shees",
//     "age": "21",
//     "isStudent": true
// }

// [
//     {},
//     {},
//     {},
// ]