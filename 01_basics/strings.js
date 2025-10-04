let name = "Shees Ahmad"
const repoCount = 45;

// console.log(name + repoCount); // don't user this 

// console.log(`My Nmae is ${name} and my repo count is ${repoCount}`); // use this instead, this is called template literals


const gameName = new String("Call-of-Duty"); 

// console.log(gameName.split("-")); // ["Call", "of", "Duty"], this is how you split a string into an array of substrings

// console.log(gameName[0]); // "C", this is how you access the first character of a string
// console.log(gameName.length); // 14, this is how you get the length of a string
// console.log(gameName.toUpperCase()); // "CALL OF DUTY", this is how you convert a string to uppercase
// console.log(gameName.toLowerCase()); // "call of duty", this is how you convert a string to lowercase
// console.log(gameName.charAt(0)); // "C", this is how you get the character at a specific index
// console.log(gameName.indexOf("Duty")); // 8, this is how you get the index of a substring in a string

// console.log(gameName.__proto__); // String.prototype, this is how you access the prototype of a string object

// primitive main us ka real value change nahi hota hai, reference main us ka address ya reference change hota hai.

const newGame = gameName.substring(0, 4); // "Call", this is how you get a substring of a string
// console.log(newGame); // "Call", this is how you get a substring of a

const newGame2 = gameName.slice(-8, 4)
// console.log(newGame2); // "Call", this is how you get a substring of a string using slice


const newStrings = "    hello    "
// console.log(newStrings)
// console.log(newStrings.trim()); // "hello", this is how you remove whitespace from both ends of a string


const url = "https://www.youtube.com/%20@SheesStudio"

// console.log(url.replace("%20", "-")); // "https://www.youtube.com/@SheesStudio", this is how you replace a substring in a string

// console.log(url.includes("youtube")); // true, this is how you check if a string contains a substring

// String properties and methods
// console.log(gameName.length); // 12, ya string ki length return karta hai
// console.log(gameName.toUpperCase()); // "CALL OF DUTY", ya string ko uppercase mein convert karta hai
// console.log(gameName.toLowerCase()); // "call of duty", ya string ko lowercase mein convert karta hai
// console.log(gameName.charAt(0)); // "C", ya string ke first character ko return karta hai
// console.log(gameName.indexOf("Duty")); // 8, ya string mein "Duty" ka index return karta hai
// console.log(gameName.split(" ")); // ["Call-of-Duty"], ya string ko space ke basis par split karta hai
// console.log(gameName.startsWith("Call")); // true, ya check karta hai ki string "Call" se start hoti hai ya nahi
// console.log(gameName.endsWith("Duty")); // true, ya check karta hai ki string "Duty" par end hoti hai ya nahi
// console.log(gameName.includes("of")); // true, ya check karta hai ki string mein "of" substring hai ya nahi
// console.log(gameName.replace("Duty", "Warzone")); // "Call-of-Warzone", ya string mein "Duty" ko "Warzone" se replace karta hai
// console.log(gameName.repeat(2)); // "Call-of-DutyCall-of-Duty", ya string ko do baar repeat karta hai
// console.log(gameName.split("-")); // ["Call", "of", "Duty"], ya string ko "-" ke basis par split karta hai
// console.log(gameName.substring(0, 4)); // "Call", ya string ka substring return karta hai
// console.log(gameName.slice(-8, 4)); // "Call", ya string ka slice return karta hai
// console.log(gameName.trim()); // "Call-of-Duty", ya string ke dono ends se whitespace remove karta hai
// console.log(gameName.charCodeAt(0)); // 67, ya string ke first character ka Unicode value return karta hai
// console.log(gameName.codePointAt(0)); // 67 // ya string ke first character ka code point value return karta hai
// console.log(gameName.lastIndexOf("Duty")); // 8, ya string mein "Duty" ka last index return karta hai
// console.log(gameName.localeCompare("Call-of-Duty")); // 0, ya string ko kisi aur string ke saath compare karta hai
// console.log(gameName.match(/Duty/)); // ["Duty"], ya string mein "Duty" ka match return karta hai
// console.log(gameName.search("Duty")); // 8, ya string mein "Duty" ka index return karta hai
// console.log(gameName.padStart(20, "-")); // "-----Call-of-Duty", ya string ko 20 characters tak pad karta hai with "-" at the start
// console.log(gameName.padEnd(20, "-")); // "Call-of-Duty-----", ya string ko 20 characters tak pad karta hai with "-" at the end