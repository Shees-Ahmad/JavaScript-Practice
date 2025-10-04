const coding = ["js", "ruby", "java", "python", "cpp"]

// coding.forEach( function(item){
//     console.log(item)
// })

// coding.forEach( (item)=> {
//     console.log(item)
// })

// function printMe(itme){
//     console.log(itme)
// }

// coding.forEach(printMe)

// coding.forEach( (item, index, arr)=> {
//     console.log(item, index, arr)
// })

const myCoding = [
    {
        languageName: "Javascript",
        languageFileName: "js"
    },
    {
        languageName: "Python",
        languageFileName: "py"
    },
    {
        languageName: "Java",
        languageFileName: "java"
    }
]

myCoding.forEach( (item)=> {
    console.log(`${item.languageFileName}, for ${item.languageName}`)
})
