let students = ["Ada", "Bayo", "Chisom", "David", "Emeka"];

console.log(students[0]); // "Ada"      (first item)
console.log(students[2]); // "Chisom"   (third item)
console.log(students[4]); // "Emeka"    (last item)

// Length: how many items are in the array
console.log(students.length); // 5

// Last item using length
console.log(students[students.length - 1]); // "Emeka"
console.log(students[4]);

//array methods
//methods are inbuilt functions that are used to manipulate arrays (datatypes)
//push() - adds an item to the end of an array
students.push("Femi");
console.log(students);

//pop() - removes the last item from an array
students.pop();
console.log(students);

//shift() - removes the first item from an array
students.shift();

//unshift() - add an item to the begining of an array
students.unshift("Ola");

//higher order array methods
//foreach
let fruits = ["Mango", "Orange", "Banana", "Pawpaw"];

// Print each fruit
fruits.forEach(function (fruit) {
  console.log("I love " + fruit);
});
fruits.forEach((fruit) => {
  console.log("I like " + fruit);
});

let arrOfNums = [1, 2, 3, 4, 5 ,6];
arrOfNums.forEach((num) => {
    console.log(num * 2);
})   

//MAP
let doubledNums = arrOfNums.map((num) => {
    return num * 2;
});
console.log(doubledNums);

let prices = [500, 1200, 800, 3000];
// Add 10% VAT to every price
let pricesWithVAT = prices.map(function(price) {
    return price * 1.1;
});

console.log(prices);         
console.log(pricesWithVAT);   

//FILTER
const studentScores = [22,45, 78, 90, 34, 67, 88, 92 , 35 , 70];
// Filter out scores greater than or equal to 70
const passingScores = studentScores.filter(function(score) {
    return score >= 70;
});
console.log(passingScores);

const failingScores = studentScores.filter((score) => score < 70);
console.log(failingScores);

//FIND

// Find first student who scored above 70
let topStudent = studentScores.find(s => s > 70);
console.log(topStudent);

//findindex
let topStudentIndex = studentScores.findIndex(s => s > 70);
console.log(topStudentIndex);