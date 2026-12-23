// const EventEmitter = require('node:events');

// const eventEmitter = new EventEmitter();
// eventEmitter.on('start', (start, end) => {
//   console.log(`started from ${start} to ${end}`);
// });

// eventEmitter.emit('start', 1, 100);
const EventEmitter = require("events");

const myFirstEmitter = new EventEmitter();

//register a listener
myFirstEmitter.on("greet", (name) => {
  console.log(`Hello ${name}`);
});

myFirstEmitter.emit("greet", "Sangam Mukherjee");