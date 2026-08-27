//Task1
// Initial execution test
console.log("Countdown App Ready");

//Task2

// Demonstration of asynchronous execution non-blocking behavior
setTimeout(() => {
  console.log("[Background Timer Task 2] Timer finished after 2 seconds!");
}, 2000);

console.log("[Main Stack Task 2] Immediately executing before timer fires.");

//Task5
// Read duration from command-line argument (default to 10 seconds if omitted)
const durationArg = process.argv[2];
let duration = durationArg ? parseInt(durationArg, 10) : 10;

console.log(`Starting countdown for ${duration} seconds. Type 'cancel' to stop.`);

const timerId = setInterval(() => {
  if (duration > 0) {
    console.log(`Time left: ${duration}s`);
    duration--;
  } else {
    console.log("Countdown finished!");
    clearInterval(timerId);
    process.exit(0);
  }
}, 1000);

// Listen for user input on process.stdin
process.stdin.setEncoding('utf-8');
process.stdin.on('data', (input) => {
  if (input.trim().toLowerCase() === 'cancel') {
    console.log('Countdown cancelled by user.');
    clearInterval(timerId);
    process.exit(0);
  }
});

//Task8
function checkTimeLeftCallback(seconds, callback) {
  setTimeout(() => {
    if (seconds <= 0) {
      callback(new Error("Time expired"), null);
    } else {
      callback(null, `Remaining time: ${seconds} seconds`);
    }
  }, 1000);
}

// Execution and log inside callback
checkTimeLeftCallback(5, (err, result) => {
  if (err) {
    console.error("Callback Error:", err.message);
  } else {
    console.log("Callback Success:", result);
  }
});

//Task9
let remainingSeconds = 5;

// Print remaining seconds every 1000ms
const intervalId = setInterval(() => {
  console.log(`Remaining: ${remainingSeconds}s`);
  remainingSeconds--;

  if (remainingSeconds < 0) {
    clearInterval(intervalId);
  }
}, 1000);

// Separate setTimeout trigger for notification upon completion
setTimeout(() => {
  console.log("Time's up!");
}, 6000);

//Task10
function checkTimeLeftPromise(seconds) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (seconds < 0) {
        reject(new Error("Invalid duration: Seconds cannot be negative."));
      } else {
        resolve(`Promise resolved: ${seconds} seconds remaining.`);
      }
    }, 1000);
  });
}

// Chaining .then() and .catch()
checkTimeLeftPromise(3)
  .then((res) => console.log(res))
  .catch((err) => console.error("Caught error:", err.message));

//Task11
async function runCountdownAsync(seconds) {
  try {
    const result = await checkTimeLeftPromise(seconds);
    console.log("Async Result:", result);
  } catch (error) {
    console.error("Async Error Caught:", error.message);
  }
}

// Test with valid input
runCountdownAsync(4);

// Test with invalid negative input to trigger catch block
runCountdownAsync(-5);

//Task13

console.log("Synchronous Start");

setTimeout(() => {
  console.log("SetTimeout Executed");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise Resolved");
});

console.log("Synchronous End");

//Task14
const EventEmitter = require('events');
const countdownEmitter = new EventEmitter();

// Event Listener
countdownEmitter.on('timeUp', () => {
  console.log("Notification: Time is up!");
});

// Countdown logic triggering event
let timer = 3;
const timerInterval = setInterval(() => {
  if (timer > 0) {
    console.log(`Tick: ${timer}`);
    timer--;
  } else {
    clearInterval(timerInterval);
    countdownEmitter.emit('timeUp');
  }
}, 1000);

//Task15
function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}m ${secs}s`;
}

function startTimer(duration) {
  console.log(`Timer initialized for ${formatTime(duration)}`);
}

module.exports = {
  formatTime,
  startTimer
};