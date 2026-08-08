//Variables-DataTypes-Arrays-Objects

var a;
var a;
a = 10;
a = 20;

console.log("Value of a :", a);

// let

let b;

b = 12;
b = 30;

console.log("Value of b :", b);

// const

const PI = 3.14;

console.log("Value of PI :", PI);

// BLOCK SCOPE

let teacher = "Khan Sir";

{
  let teacher = "Rishav";
  console.log("Inside Block :", teacher);
}

console.log("Outside Block :", teacher);

// var is NOT block scoped

{
  var marks = 20;
}

console.log("Marks :", marks);

// FUNCTION SCOPE

function demoFunction() {
  var course = "JavaScript";
  let duration = "2 Months";
  const trainer = "Vinay";

  console.log("\nInside Function");

  console.log(course);
  console.log(duration);
  console.log(trainer);
}

demoFunction();

// PRIMITIVE DATA TYPES

let name = "Vinay";
console.log(typeof name);

const score = 70;
console.log(typeof score);

let isPlaced = false;
console.log(typeof isPlaced);

let attendance = null;
console.log(typeof attendance); // object (JavaScript Bug)

let city;
console.log(typeof city);

let mobileNumber = 9876543210123456789n;
console.log(typeof mobileNumber);

let id = Symbol("Student");
console.log(typeof id);

// ARRAYS
let nums = [10, 20, 30, 40, 50, "Vinay", false];

// Accessing Array Elements

console.log(nums[0]);
console.log(nums[1]);
console.log(nums[2]);
console.log(nums[3]);
console.log(nums[4]);

// ARRAY TRAVERSAL

// Using for loop

for (let i = 0; i < nums.length; i++) {
  console.log(nums[i]);
}

for (let i = 0; i < nums.length; i += 2) {
  console.log(nums[i]);
}

// Using for...of loop

for (let value of nums) {
  console.log(value);
}

// OBJECTS

const obj = {
  "first name": "Vinay",
  age: 28,
  address: "Datia",
};

// Accessing Object Properties

console.log(obj["first name"]);
console.log(obj.age);

// Traversing an Object

for (let key in obj) {
  console.log("Key   :", key);
  console.log("Value :", obj[key]);
}
// ARRAY METHODS

let arr = [10, 20, 30, 40];
// push

arr.push(50);
arr.push(70);

// pop()

arr.pop();

// shift()

arr.shift();

// unshift()

arr.unshift(5);

console.log(arr);
