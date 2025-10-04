// for

// for (let i = 0; i <= 10; i++) {
//     const element = i;
//     console.log(element);
//     if (element == 5) {
//         console.log(`${i} is best number`)
//     }
// }


// for (let i = 1; i <= 10; i++) {
//     // console.log(`Outer loop value ${i}`)
//     for (let j = 1; j <= 10; j++) {
//         // console.log(`Inner loop value ${j} and inner ${i}`)
//     //    console.log(`${i} * ${j} =  ${i*j}`) ;
//     }
    
// }

// let myArray = ["Superman", "Batman", "Spiderman"]
// console.log(myArray.length)
// for (let index = 0; index < myArray.length; index++) {
//     const element = myArray[index];
//     console.log(element)
// }

// break and continue

for (let index = 0; index <= 20 ; index++) {
    if (index == 5) {
        console.log(`Detected ${index}`)
         // break 
        // iska matlab: loop isi point par ruk jayega 
        // aur age ka loop execute nahi hoga.
        // yani agar break use karte ho to output 0 → 5 tak hi aata.

        continue 
        // iska matlab: current iteration skip kar do 
        // aur next iteration start kar do.
        // yani 5 ke liye "value of i is 5" print nahi hoga,
        // seedha loop agle index (6) par chala jayega.
    }
    console.log(`value of i is ${index}`)
    
}