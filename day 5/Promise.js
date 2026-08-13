
//Example 1 : Creating a Promise

const promise = new Promise((resolve, reject) => {
  const success = true;

  if (success) {
    resolve("Data Loaded Successfully");
  } else {
    reject("Something Went Wrong");
  }
});

console.log(promise);


// Example 2 : then()

const promise = new Promise((resolve) => {
  resolve("Data Loaded Successfully");
});

promise.then((result) => {
  console.log(result);
});


const promise = new Promise((resolve, reject) => {
  reject("Network Error");
});

promise.catch((error) => {
  console.log(error);
});



// Example 4 : resolve() and reject()

const promise = new Promise((resolve, reject) => {
  const success = true;

  if (success) {
    resolve("Login Successful");
  } else {
    reject("Invalid Username or Password");
  }
});

promise

  .then((result) => {
    console.log(result);
  })

  .catch((error) => {
    console.log(error);
  });


//Example 5 : finally()



const promise = new Promise((resolve) => {
  resolve("Success");
});

promise

  .then((result) => {
    console.log(result);
  })

  .finally(() => {
    console.log("Request Completed");
  });



//Example 6 : Food Delivery


function orderFood() {
  return new Promise((resolve) => {
    console.log("Preparing Food...");

    setTimeout(() => {
      resolve("Food Delivered");
    }, 3000);
  });
}

orderFood()
  .then((message) => {
    console.log(message);
  })

  .finally(() => {
    console.log("Thank You!");
  });



//Example 7 : Promise Chaining

new Promise((resolve) => {
  resolve(10);
})

  .then((num) => {
    console.log(num);

    return num * 2;
  })

  .then((num) => {
    console.log(num);

    return num * 2;
  })

  .then((num) => {
    console.log(num);
  });
