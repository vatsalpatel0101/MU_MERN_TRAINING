// Example 1: Simple Callback

function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}

function thankYou() {
    console.log("Thank you for visiting.");
}

greet("Vinay", thankYou);

// Example 2: Multiple Callbacks


function login(callback) {
    console.log("User Logged In");
    callback();
}

function getProfile(callback) {
    console.log("Profile Loaded");
    callback();
}

function showDashboard() {
    console.log("Dashboard Opened");
}

login(() => {
    getProfile(() => {
        showDashboard();
    });
});


// Example 3: Callback Hell (Pyramid of Doom)

function login(callback) {
    console.log("Login Successful");
    callback();
}

function getProfile(callback) {
    console.log("Profile Loaded");
    callback();
}

function getOrders(callback) {
    console.log("Orders Loaded");
    callback();
}

function makePayment(callback) {
    console.log("Payment Successful");
    callback();
}

login(() => {

    getProfile(() => {

        getOrders(() => {

            makePayment(() => {

                console.log("Order Completed");

            });

        });

    });

});
