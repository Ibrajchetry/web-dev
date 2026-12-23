// function delayFn(time) {
//   return new Promise((resolve) => setTimeout(resolve, time));
// }

// console.log("Promise lecture starts");
// delayFn(2000).then(() => console.log("after 2 seconds promise resolved"));
// console.log("end");

// function divideFn(num1, num2) {
//   return new Promise((resolve, reject) => {
//     if (num2 === 0) {
//       reject("Can not perform division by 0");
//     } else {
//       resolve(num1 / num2);
//     }
//   });
// }

// divideFn(10, 5)
//   .then((result) => console.log(result, "res"))
//   .catch((error) => console.log(error, "err"));



// const myPromise = new Promise((resolve, reject) => {
//   let success = false;

//   if (success) {
//     resolve("Data received ✅");
//   } else {
//     reject("Something went wrong ❌");
//   }
// });

// myPromise
// .then( mes => console.log(mes))
// .catch( mes => console.log(mes))
