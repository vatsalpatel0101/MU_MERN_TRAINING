function add(a, b) {
  const sum = a + b;
  console.log("Sum:", sum);
}

add(10, 30);

// 2. Arrow Function (ES6)

const addArrow = (a, b) => {
  const sum = a + b;
  console.log("Sum:", sum);
};

addArrow(10, 30);

// 3. Callback Function

function greet() {
  return "Vinay";
}
function hoc(callback) {
  const message = "Hello " + callback();
  console.log(message);
}

hoc(greet);

// 4. Callback Using a Named Function

hoc(function greet() {
  return "Vinay";
});

// 5. Callback Using an Anonymous Function

hoc(function () {
  return "Vinay";
});

// 6. Callback Using an Arrow Function

hoc(() => {
  return "Vinay";
});

// 7. Real-Life Example of Callback Function

function orderPlaced(callback) {
  console.log("Order has been placed successfully.");
  callback();
}

function sendConfirmation() {
  console.log("Confirmation email sent.");
}

orderPlaced(sendConfirmation);

// 8. IIFE (Immediately Invoked Function Expression)

(function () {
  console.log("This is an IIFE Function.");
})();
