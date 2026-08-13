// Example 1 : Synchronous Programming

console.log("Start");

const add = (a, b) => a + b;
const sub = (a, b) => a - b;

console.log("Addition :", add(10, 5));
console.log("Subtraction :", sub(10, 5));

console.log("End");

// Example 2 : Asynchronous Programming

console.log("Line 1");

setTimeout(() => {
  console.log("Line 2");
}, 0);

console.log("Line 3");

//Example 3 : setTimeout()

console.log("Program Started");

setTimeout(() => {
  console.log("Executed after 3 seconds");
}, 3000);

console.log("Program Ended");

//Example 4 : setInterval()

const timer = setInterval(() => {
  console.log("Hello Students");
}, 2000);

//Example 5 : clearInterval()

const timer = setInterval(() => {
  console.log("Learning JavaScript...");
}, 1000);

setTimeout(() => {
  clearInterval(timer);
  console.log("Interval Stopped");
}, 5000);

//Example 6 : Async Function

async function greet() {
  return "Welcome Students!";
}

greet().then((message) => {
  console.log(message);
});

//Example 7 : Understanding async & await

console.log("Line 5");

async function sum() {
  console.log("Line 1");

  await console.log("Line 2");

  console.log("Line 3");

  console.log("Line 4");
}

sum();

console.log("Line 6");
console.log("Line 7");

//Example 8 : await with Promise

function wait() {
  return new Promise((resolve) => {
    setTimeout(resolve, 2000);
  });
}

async function demo() {
  console.log("Start");

  await wait();

  console.log("After 2 Seconds");
}

demo();

console.log("Program Continues");

//Example 9 : Real-Life Example

function orderFood() {
  return new Promise((resolve) => {
    console.log("Food Ordered");

    setTimeout(() => {
      resolve("Food Delivered");
    }, 3000);
  });
}

async function customer() {
  console.log("Customer Waiting");

  const message = await orderFood();

  console.log(message);
}

customer();

console.log("Watching YouTube while waiting...");

//Example 10: Interview Question

console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

Promise.resolve().then(() => {
  console.log("C");
});

console.log("D");
