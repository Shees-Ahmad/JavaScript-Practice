const marvelHeros = ["thor", "ironman", "spiderman"];
const dcHeros = ["batman", "superman", "flash"];

// marvelHeros.push(dcHeros)

// console.log(marvelHeros)
// console.log(marvelHeros[3][0])

// let allHeros = marvelHeros.concat(dcHeros)
// console.log(allHeros)

const allNewHeros = [...marvelHeros, ...dcHeros];  //Spread Operator (...)
// console.log(allNewHeros)

const anotherArr = [
  1,
  2,
  3,
  4,
  [5, 6, 7],
  8,
  [9, 10, [11, 12, [55], 44], 54],
  121,
];
const realAnotherArr = anotherArr.flat(Infinity);
// console.log(realAnotherArr)

// console.log(Array.isArray("Shees"));
// console.log(Array.from("Shees"));
// console.log(Array.from({ name: "shees", age: 21, isStudent: true })); // intresting


let score = 100
let score1 = 200
let score2 = 300

console.log(Array.of(score, score1, score2))


