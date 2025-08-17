// 1. Create a variable using var to store your name. (10 pts)
var name = "Beejay";
console.log("1. Name:", name);

// 2. Create a variable using let to store your age, but store it as a string, not a number. (10 pts)
let age = "23";
console.log("2. Age (string):", age);

// 3. Create a constant PI with the value 3.1416 and try reassigning it — observe the error. (10 pts)
const PI = 3.1416;
// PI = 3.14; // Uncommenting this line will throw an error because constants cannot be reassigned.
console.log("3. PI:", PI);

// 4. Create variable boolean isStudent, but set it dynamically to true if your age is less than 25, otherwise false. (10 pts)
let isStudent = parseInt(age) < 25;
console.log("4. isStudent:", isStudent);

// 5. Create an object person with nested properties. (10 pts)
let person = {
    name: "Beejay",
    age: 23,
    address: {
        city: "Davao",
        country: "Philippines"
    },
    hobbies: ["coding", "reading", "gaming"]
};
console.log("5. Person:", person);

// 6. An array colors containing at least 5 color names (include at least one repeated value). (10 pts)
let colors = ["red", "blue", "green", "yellow", "blue"];
console.log("6. Colors:", colors);

// 1. Reverse and Transform (20 pts)
let words = ["apple", "banana", "cherry", "date", "elderberry"];
let transformedWords = [];
for (let word of words) {
    let reversedWord = "";
    for (let i = word.length - 1; i >= 0; i--) {
        reversedWord += word[i];
    }
    transformedWords.push(reversedWord.toUpperCase());
}
console.log("Transformed Words:", transformedWords);

// 2. Filtering and Counting (20 pts)
let numbers = [12, 45, 67, 23, 90, 32, 11, 9, 28];
let evenAndGreaterThan20 = [];
for (let num of numbers) {
    if (num % 2 === 0 && num > 20) {
        evenAndGreaterThan20.push(num);
    }
}
console.log(`Found ${evenAndGreaterThan20.length} numbers: [${evenAndGreaterThan20}]`);