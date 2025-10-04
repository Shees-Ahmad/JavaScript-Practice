// Dates

// const date = new Date()
// console.log(date)
// console.log(date.toString())
// console.log(date.toDateString())
// console.log(date.toTimeString())
// console.log(date.toISOString())
// console.log(date.toLocaleDateString())
// console.log(date.toLocaleTimeString())
// console.log(date.getFullYear())
// console.log(date.getMonth()) // 0-11
// console.log(date.getDate()) // 1-31
// console.log(date.getDay()) // 0-6
// console.log(date.getHours()) // 0-23
// console.log(date.getMinutes()) // 0-59
// console.log(date.getSeconds()) // 0-59
// console.log(date.getMilliseconds()) // 0-999
// console.log(date.getTime()) // milliseconds since 1 Jan 1970

// console.log(typeof date) // object


const myCreatedDate = new Date()
// const myCreatedDate = new Date("2025-08-21")
// const myCreatedDate = new Date("08-21-2025")
// console.log(myCreatedDate.toLocaleString()) // "Thu Aug 21 2025"


let myTimeStamp = Date.now() // milliseconds since 1 Jan 1970

// console.log(myTimeStamp)
// console.log(myCreatedDate.getTime())
// console.log(Math.floor(Date.now()/1000))

let newDate = new Date()
console.log(newDate.getMonth())
console.log(newDate.getDay())
console.log(newDate.getFullYear())

// `${newDate.getDate()} and the time`

console.log(newDate.toLocaleString('en-US', {
  weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
}))