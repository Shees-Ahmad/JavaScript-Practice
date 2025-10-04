// Arrays

const arr = [0, 1, 2, 3, 4, 5]

const heros = ["Superman", "Batman", "Spiderman", "Ironman"]

const arr2 = new Array(1, 2, 3, 4, 5)

// console.log(arr[0] )


// Array Methods

// arr.push(6); // ya array ke end mein 6 add karta hai
// arr.unshift(-1); // ya array ke start mein -1 add karta hai
// arr.pop(); // ya array ke end se last element ko remove karta hai
// arr.shift(); // ya array ke start se first element ko remove karta hai
// arr.splice(2, 1); // ya array ke 2nd index se 1 element ko remove karta hai
// arr.reverse(); // ya array ko reverse karta hai
// arr.sort(); // ya array ko sort karta hai
// arr.concat([6, 7, 8]); // ya array ko dusre array ke saath concatenate karta hai
// arr.join(", "); // ya array ke elements ko string mein join karta hai
// arr.slice(1, 4); // ya array ka slice return karta hai from index
// arr.indexOf(3); // ya array mein 3 ka index return karta hai
// arr.includes(4); // ya check karta hai ki array mein 4 hai ya nahi


// Slice, Splice

console.log("A ", arr);

const myan1 = arr.slice(1, 3)
console.log(myan1)

console.log("B ", arr);

const myan2 = arr.splice(1, 3)
console.log("C ", arr);
console.log(myan2)