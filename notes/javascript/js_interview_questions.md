## 1. Data Types

JavaScript has two kinds of data types.

- **Primitive** – holds a single value and is immutable (you cannot change the value itself, only replace it).
- **Non-Primitive (Reference)** – holds collections or complex values and is mutable (can be changed).

```js
// Primitive Data Types

// 1. String
let str = 'Hello, World!';
console.log(typeof str); // string

// 2. Number
let num = 100;
console.log(typeof num); // number

// 3. Boolean
let isAvailable = true;
console.log(typeof isAvailable); // boolean

// 4. Undefined
let x;
console.log(typeof x); // undefined

// 5. Null
let y = null;
console.log(typeof y); // object (special case in JS)

// 6. BigInt
let largeNum = 12345678901234567890n;
console.log(typeof largeNum); // bigint
```

```js
// Non-Primitive (Reference) Data Types

// 1. Object
let person = { name: 'Mani', age: 30 };
console.log(typeof person); // object

// 2. Array
let fruits = ['apple', 'banana', 'cherry'];
console.log(typeof fruits);         // object
console.log(Array.isArray(fruits)); // true

// 3. Function
function greet() {
  return 'Hi there!';
}
console.log(typeof greet); // function
```

## 2. Tricky Type Examples

Common output questions. JavaScript changes the type automatically (type coercion).

```js
"5" + 1            // "51"     (string concatenation)
"5" - 1            // 4        (string converted to number)
"foo" + + "bar"    // "fooNaN" (+"bar" → NaN)

true + false       // 1     (true → 1, false → 0)
true == 1          // true
false == 0         // true
false === 0        // false (different types)

0 == false         // true
0 === false        // false
null == 0          // false
null >= 0          // true  (comparison forces null → 0)

undefined == null  // true  (loose equality special rule)
undefined === null // false (different types)
NaN === NaN        // false (NaN is never equal to itself)
NaN !== NaN        // true  (NaN is never equal to itself)
Number.isNaN(NaN)  // true  (correct way to check)

typeof null        // "object" (historical JS bug)
typeof NaN         // "number"
typeof []          // "object"
typeof {}          // "object"

[] == []           // false (different references)
{} == {}           // false (different references)
[] == ![]          // true  (tricky: [] is truthy, ![] → false → 0, [] → 0)
```

## 3. For Loop

Runs a block of code again and again.

```js
// General syntax
for (initialization; condition; increment/decrement) {
  // Code to execute
}

// Example 1: Incrementing loop
for (let i = 0; i < 10; i++) {
  console.log(i);
}

// Example 2: Decrementing loop
for (let i = 10; i > 0; i--) {
  console.log(i);
}

// Example 3: for...of loop (iterates over values)
const items = ['one', 'two'];
for (const item of items) {
  console.log(item);
}

// Example 4: for...in loop (iterates over keys/indexes)
for (const index in items) {
  console.log(items[index]);
}
```

## 4. Hoisting

Hoisting means variable and function **declarations** are moved to the top of their scope before the code runs. Only the declarations are hoisted, not the assignments.

```js
// Actual code
console.log(x); // undefined (declared, but not assigned yet)
var x = 5;

// Behind the scenes, JavaScript treats it like:
var x;          // declaration is hoisted
console.log(x); // undefined
x = 5;          // assignment happens here
```

- `var` is hoisted and set to `undefined`. Using it before its line gives `undefined`, not an error.
- `let` and `const` are also hoisted, but **not initialized**. They stay in the **Temporal Dead Zone (TDZ)** until their line runs. Using them before that gives a `ReferenceError`.

### Temporal Dead Zone (TDZ)

The time between the hoisting of a `let`/`const` variable and its line in the code. The variable exists in memory but cannot be used yet.

## 5. Scope Types

Scope decides where a variable can be used.

| Scope Type | Description |
|---|---|
| Global Scope | Variables declared outside any function/block |
| Function Scope | Scope limited to the function (with `var`) |
| Block Scope | Scope limited to `{}` blocks (with `let`, `const`) |
| Module Scope | Scope limited to the ES6 module file |

### Lexical scope

Lexical scope means inner functions can see and use variables from their parent (outer) functions. It is not a separate scope type; it is a scope resolution rule.

```js
// ✅ Global Scope
var globalVar = "I'm a global variable"; // declared outside of any function or block

function accessGlobal() {
  console.log("Inside function:", globalVar); // ✅ Accessible
}
accessGlobal();
console.log("Outside function:", globalVar);              // ✅ Accessible globally
console.log("From window (in browser):", window.globalVar); // ✅ globalVar is attached to window

// ✅ Function Scope (with var)
function testFunctionScope() {
  var functionVar = "I'm function-scoped";
  console.log("Inside function:", functionVar); // ✅ Accessible inside
}
testFunctionScope();
// console.log("Outside function:", functionVar); // ❌ Error: functionVar is not defined

// ✅ Block Scope (with let and const)
if (true) {
  let blockLet = "I'm block scoped (let)";
  const blockConst = "I'm block scoped (const)";
  console.log("Inside block:", blockLet);   // ✅
  console.log("Inside block:", blockConst); // ✅
}
// console.log(blockLet);   // ❌ Error
// console.log(blockConst); // ❌ Error

for (let i = 0; i < 2; i++) {
  console.log("Loop i:", i); // ✅ Accessible inside loop
}
// console.log(i); // ❌ Error: i is block scoped

// ✅ Module Scope
// In a module file (myModule.mjs):
// const secret = "Hidden in module";       // Not accessible outside unless exported
// export const visible = "Exported variable";

// In main file (main.mjs):
// import { visible } from './myModule.mjs';
// console.log(visible); // ✅ Accessible
// console.log(secret);  // ❌ Error
```

## 6. var vs let vs const

Three ways to declare a variable.

### var

```js
// ✅ 1. Function scope -- not block scope
if (true) {
  var a = 10;
}
console.log(a); // ✅ 10 -- because var ignores block scope

function testVar() {
  var b = 20;
  console.log("Inside function:", b); // ✅ Works
}
testVar();
// console.log(b); // ❌ Error: b is not defined (function-scoped)

// ✅ 2. Global scope when declared outside a function
var globalVar = "I'm global";
console.log(window.globalVar); // ✅ "I'm global" -- attached to window in browser

// ✅ 3. Not global if declared inside a function
function checkWindowBinding() {
  var local = "I'm local";
  console.log("Inside:", local); // ✅ Works
}
checkWindowBinding();
// console.log(window.local); // ❌ undefined -- not added to window

// ✅ 4. Can be reassigned and redeclared
var x = 5;
var x = 10; // ✅ No error
x = 15;
console.log(x); // ✅ 15

// ✅ 5. Hoisted and initialized as undefined
console.log(hoistedVar); // ✅ undefined -- hoisted, but not yet assigned
var hoistedVar = 100;
```

### let

```js
// ✅ 1. Has block scope -- only accessible inside its block
if (true) {
  let a = 10;
  console.log("Inside block:", a); // ✅ 10
}
// console.log(a); // ❌ Error: a is not defined (block scoped)

// ✅ 2. Can be reassigned but not redeclared in the same scope
let x = 5;
x = 7; // ✅ Reassignment is allowed
// let x = 10; // ❌ Error: Identifier 'x' has already been declared

// ✅ 3. It is hoisted -- but NOT initialized (Temporal Dead Zone)
console.log(b); // ❌ ReferenceError: Cannot access 'b' before initialization
let b = 20;     // TDZ ends here

// ✅ 4. If declared globally, it's NOT added to window
let globalLet = "Hi";
// console.log(window.globalLet); // ❌ undefined -- not attached to window

// ✅ 5. Scope limited to the file/module (in module-based JS)
export let counter = 0; // Only accessible in this file or if imported in another file
```

### const

```js
// ✅ 1. Has block scope -- just like let
if (true) {
  const name = "Mani";
  console.log("Inside block:", name); // ✅ "Mani"
}
// console.log(name); // ❌ Error: name is not defined (block-scoped)

// ✅ 2. Cannot be reassigned or redeclared
const age = 25;
// age = 30;       // ❌ TypeError: Assignment to constant variable
// const age = 40; // ❌ SyntaxError: Identifier 'age' has already been declared

// ✅ 3. Hoisted but not initialized (TDZ error if accessed early)
console.log(city); // ❌ ReferenceError: Cannot access 'city' before initialization
const city = "Chennai"; // TDZ ends here

// ✅ 4. Not added to window object when declared globally
const globalConst = "Hello";
// console.log(window.globalConst); // ❌ undefined

// ✅ 5. Module/file scoped (not accessible from other files unless exported)
const internalValue = 42;
// export const internalValue = 42; // ← To make it available for import in another file
```

| Feature | var | let | const |
|---|---|---|---|
| Scope | Function scope | Block scope `{}` | Block scope `{}` |
| Hoisted | ✅ Yes | ✅ Yes | ✅ Yes |
| Initialized at hoist? | ✅ Yes (as `undefined`) | ❌ No (TDZ error) | ❌ No (TDZ error) |
| Reassignable? | ✅ Yes | ✅ Yes | ❌ No |
| Redeclarable in same scope? | ✅ Yes | ❌ No | ❌ No |
| Added to `window`? | ✅ Yes (if global) | ❌ No | ❌ No |

## 7. Closure

A closure lets an inner function use variables from its outer function, even after the outer function has finished.

```text
Closure = Function + Remembered Environment
```

```js
function greet(name) {
  console.log("greet executed");
  return function (message) {
    console.log(`${message}, ${name}`);
  };
}

const sayHello = greet("Mani"); // greet is executed here

// Now greet is DONE. But `sayHello` still uses `name`!
sayHello("Hello"); // Still prints: Hello, Mani
```

## 8. Shallow Copy vs Deep Copy

- **Shallow copy** – copies only the top-level properties. Nested objects are still shared, so changing a nested value **affects the original**.
- **Deep copy** – copies everything, including nested objects. The original and the copy are **fully independent**.

```js
// Shallow Copy Example
let original = { name: "John", address: { city: "Chennai" } };
let shallowCopy = { ...original };

shallowCopy.address.city = "Mumbai";
console.log(original.address.city); // "Mumbai" (original is affected)

// Deep Copy Example
let originalObj = { name: "Mike", address: { city: "Delhi" } };
let deepCopy = JSON.parse(JSON.stringify(originalObj));

deepCopy.address.city = "Bangalore";
console.log(originalObj.address.city); // "Delhi" (original is NOT affected)
```

## 9. Spread Operator & Rest Operator

Both use `...`, but they do opposite jobs.

- **Spread** – "unpacks" items from an array or object. Use it to copy arrays, combine arrays, or pass array items as separate function arguments.
- **Rest** – "gathers" many values into one array. Used in functions that accept any number of arguments.

```js
// Spread: take all values from one array and insert them into another
let arr1 = [1, 2];
let arr2 = [...arr1, 3, 4];
console.log(arr2); // [1, 2, 3, 4]

// Rest: collect all arguments passed to a function
function showNames(...names) {
  console.log(names);
}
showNames("John", "Mike", "Sara"); // ["John", "Mike", "Sara"]
```

## 10. setTimeout & setInterval

- `setTimeout` – runs a function **once** after a delay (in milliseconds).
- `setInterval` – runs a function **again and again** at every interval (in milliseconds).

```js
// Syntax: setTimeout(function, delay);
setTimeout(() => {
  console.log("This runs after 2 seconds");
}, 2000); // 2000 ms = 2 seconds

// Syntax: setInterval(function, interval);
setInterval(() => {
  console.log("This runs every 1 second");
}, 1000); // 1000 ms = 1 second
```

## 11. Debouncing & Throttling

### Debouncing (wait until the user stops)

- Waits for the user to stop doing something, then runs the function.
- Runs the function after a delay, only if the event hasn't fired again during that time.
- Used in: search boxes, form validation, auto-save.

### Throttling (run at intervals)

- Lets the function run once every fixed time, no matter how many times it's triggered.
- Limits the function to run at most once every X ms.
- Used in: scroll, resize, API rate limits.

## 12. Promise

A Promise represents the future result of an asynchronous operation. It can either:

- ✅ Resolve successfully (fulfilled)
- ❌ Reject with an error (failed)

### Promise states

1. **Pending** – the promise is still running (not yet settled).
2. **Fulfilled** – the async operation succeeded (resolved).
3. **Rejected** – the async operation failed (rejected).

```js
const promise = new Promise((resolve, reject) => {
  // Simulate success
  setTimeout(() => resolve("Data loaded"), 1000);
});

promise
  .then((data) => {
    console.log(data); // Data loaded
  })
  .catch((error) => {
    console.error(error);
  });
```

### Promise.all()

Runs many promises in parallel and waits until all succeed. If any one fails, the whole thing fails immediately.

```js
const p1 = Promise.resolve("✅ Promise 1");
const p2 = Promise.resolve("✅ Promise 2");
const p3 = Promise.reject("❌ Promise 3 failed");

Promise.all([p1, p2, p3])
  .then((results) => console.log("All Success:", results))
  .catch((error) => console.log("Failed:", error));

// Failed: ❌ Promise 3 failed
```

### Promise.allSettled()

Runs many promises in parallel and waits for all to finish (fulfilled or rejected). It does not fail if some fail.

```js
const p1 = Promise.resolve("✅ Promise 1");
const p2 = Promise.reject("❌ Promise 2 failed");
const p3 = Promise.resolve("✅ Promise 3");

Promise.allSettled([p1, p2, p3]).then((results) => console.log(results));

/* [
  { status: 'fulfilled', value: '✅ Promise 1' },
  { status: 'rejected',  reason: '❌ Promise 2 failed' },
  { status: 'fulfilled', value: '✅ Promise 3' }
] */
```

## 13. Event Loop

JavaScript runs code line by line in a **single thread**, but it can still handle async work like `setTimeout`, Promises, `fetch` and DOM events. The **Event Loop** makes this possible without blocking the main thread.

- **Single-threaded** – JavaScript does only one thing at a time in the main thread.
- **Event Loop** – lets JavaScript handle async work without blocking the main thread.

### Call Stack

Keeps track of function execution.

1. Each synchronous statement (like `console.log()`) is pushed onto the call stack.
2. It runs immediately.
3. When it finishes, it is popped off the stack.
4. Then the next line is pushed, run and removed, one by one.

### Web API

Provided by the browser, not by JavaScript itself. For example: `setTimeout`, `setInterval`, DOM (`document.getElementById`), `fetch`, `addEventListener`, Geolocation, LocalStorage.

```js
console.log("Start");

// setTimeout and fetch are Web APIs: browser features, not JavaScript code
setTimeout(() => {
  console.log("Inside timeout");
}, 1000);

console.log("End");
```

Step by step:

1. `console.log("Start")` → runs → prints "Start" → removed from the stack.
2. `setTimeout(...)` → handed to the Web API → timer starts → removed from the stack.
3. `console.log("End")` → runs → prints "End" → removed from the stack.
4. After 1000 ms, the Web API puts the callback in the **Callback Queue**.
5. The Event Loop sees the Call Stack is empty and moves the callback onto the stack.
6. "Inside timeout" is printed.

### Callback Queue (Macrotask Queue)

`setTimeout`, `setInterval`, `setImmediate`, DOM events.

### Microtask Queue

`Promise.then`, `catch`, `finally`.

### How the Event Loop decides

- It keeps checking if the Call Stack is empty.
- If it is empty, it first runs **all** microtasks, in order.
- Only when the Microtask Queue is empty does it take **one** macrotask from the Callback Queue and run it.

## 14. Async & Await

- **Synchronous** – you go to a restaurant, order food and sit waiting until it arrives. Each line runs only after the previous one finishes.
- **Asynchronous** – you order food for home delivery and keep watching TV while waiting. A non-blocking task (like `setTimeout`) runs in the background. The `async` keyword makes a function always return a promise.
- **Await** – you order food and pause everything until it arrives. `await` pauses the function until the promise resolves.

```js
// 👉 Synchronous
console.log("Order food");
console.log("Wait for food");
console.log("Eat food");
/* Output
Order food
Wait for food
Eat food */
```

```js
// 👉 Asynchronous (non-blocking with setTimeout)
console.log("Order food");
setTimeout(() => {
  console.log("Food delivered!");
}, 3000); // Simulates 3-second delivery
console.log("Watch TV while waiting...");
/* Output
Order food
Watch TV while waiting...
Food delivered!   <-- appears after 3 seconds */
```

```js
// 👉 Await (pausing with await)
async function orderFood() {
  console.log("Order food");
  await waitForFood(); // Wait for the promise
  console.log("Food delivered! Eating...");
}

function waitForFood() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve();
    }, 3000); // Resolve after 3 seconds
  });
}

orderFood();
/* Output
Order food
(wait 3 seconds...)
Food delivered! Eating... */
```

## 15. call, apply & bind

All three let us **decide what `this` should be**, instead of relying on the default.

- **call** → set `this` + run immediately (arguments one by one)
- **apply** → set `this` + run immediately (arguments as an array)
- **bind** → set `this` + create a new function to run later

```js
// call
function introduce(greeting, city) {
  console.log(`${greeting}, I am ${this.name} from ${city}`);
}

const person1 = { name: "Mani" };
const person2 = { name: "Vel" };

// Pass arguments one by one after the object
introduce.call(person1, "Hello", "Chennai");
introduce.call(person2, "Hello", "Chennai");
// First parameter → sets this. Remaining parameters → normal arguments.
```

```js
// apply
// Pass arguments as an array
introduce.apply(person1, ["Hi", "Chennai"]);
introduce.apply(person2, ["Hello", "Madurai"]);
// First parameter → sets this. Second parameter must be an array.
```

```js
// bind
const person = { name: "Mani" };

// Create a new function with this bound
const boundIntro = introduce.bind(person, "Hey", "Coimbatore");

// Call later
boundIntro();
// bind() does not call the function immediately.
// It returns a new function with this fixed. Arguments can be pre-set or added later.
```

## 16. Event Bubbling, Capturing & Delegation

### Event bubbling

The event goes from the target element **up** to its ancestors (inner → outer).

If a `<div>` has a click listener and the `<button>` inside it also has one, clicking the button runs both. To stop the event from reaching the parent, call `event.stopPropagation()` in the button's handler.

```html
<div id="parent" style="padding: 20px; background-color: lightblue;">
  Parent Div
  <button id="child">Click Me</button>
</div>
```

```js
document.getElementById("parent").addEventListener("click", function () {
  console.log("Parent div clicked");
});

document.getElementById("child").addEventListener("click", function (event) {
  console.log("Button clicked");
  event.stopPropagation(); // Prevents event bubbling
});

/* Output
Button clicked

Without stopPropagation():
Button clicked
Parent div clicked */
```

### Event capturing

The opposite of bubbling: the event starts at the outermost element and goes **down** to the target. Pass `true` as the third argument of `addEventListener`.

```html
<div id="outer" style="padding: 30px; background: lightblue;">
  Outer Div
  <div id="inner" style="padding: 20px; background: lightgreen;">
    Inner Div
    <button id="btn">Click Me</button>
  </div>
</div>
```

```js
document.getElementById("outer").addEventListener("click", () => {
  console.log("Outer div clicked - capturing");
}, true); // 👈 capture = true

document.getElementById("inner").addEventListener("click", () => {
  console.log("Inner div clicked - capturing");
}, true); // 👈 capture = true

document.getElementById("btn").addEventListener("click", () => {
  console.log("Button clicked - target");
});

/* Output
Outer div clicked - capturing
Inner div clicked - capturing
Button clicked - target */
```

### Event delegation

Instead of adding a listener to every child, add **one listener to the parent** and let the event bubble up to it.

```html
<ul id="list">
  <li>Item 1</li>
  <li>Item 2</li>
  <li>Item 3</li>
</ul>
```

```js
document.getElementById("list").addEventListener("click", function (event) {
  if (event.target.tagName === "LI") {
    console.log("You clicked:", event.target.textContent);
  }
});

// You clicked: Item 2
```

## 17. The this Keyword

`this` refers to different things depending on **how the function is called**:

1. Inside an object method → `this` is the object itself.
2. Alone or in a regular function → `this` is the global object (`window` in browsers).
3. In strict mode → `this` is `undefined`.
4. Inside an event handler → `this` is the HTML element that triggered the event.
5. With `call()`, `apply()`, `bind()` → you set `this` yourself.

```js
// 1. this in Object Method
const person = {
  name: "John",
  greet() {
    console.log("Hello, " + this.name); // 'this' refers to 'person'
  },
};
person.greet(); // Hello, John

// 2. this in a Regular Function
function showThis() {
  console.log(this); // In browsers, the global object (window)
}
showThis(); // [object Window]

// 3. this in Strict Mode
"use strict";
function strictThis() {
  console.log(this); // undefined in strict mode
}
strictThis(); // undefined

// 4. this in Event Handler
document.body.innerHTML = '<button id="myBtn">Click me</button>';
document.getElementById("myBtn").addEventListener("click", function () {
  console.log(this); // the button element
});

// 5. Using call(), apply(), bind()
const user = { name: "Alice" };

function sayHi() {
  console.log("Hi " + this.name);
}

sayHi.call(user);  // Hi Alice
sayHi.apply(user); // Hi Alice

const boundFunc = sayHi.bind(user);
boundFunc();       // Hi Alice
```

## 18. Array Methods

The most used array methods, with their parameters and a short example.

```js
// 1. push(item1, ..., itemN) – adds items to the end
let arr1 = [1, 2];
arr1.push(3, 4); // [1,2,3,4]

// 2. pop() – removes the last item and returns it
let last = arr1.pop(); // 4

// 3. unshift(item1, ..., itemN) – adds items to the start
arr1.unshift(0); // [0,1,2,3]

// 4. shift() – removes the first item and returns it
let first = arr1.shift(); // 0

// 5. concat(array1, ..., arrayN) – combines arrays into a new array
let arr2 = [4, 5];
let combined = arr1.concat(arr2); // [1,2,3,4,5]

// 6. join(separator?) – joins items into a string
let str = arr1.join('-'); // "1-2-3"

// 7. slice(start?, end?) – returns a shallow copy of part of an array
let sliced = arr1.slice(1, 3); // [2,3]

// 8. splice(start, deleteCount, item1, ...) – adds/removes items in place
arr1.splice(1, 1, 'a'); // [1,'a',3]

// 9. indexOf(searchElement, fromIndex?) – index of the item, or -1
let i = arr1.indexOf('a'); // 1

// 10. includes(searchElement, fromIndex?) – checks if the array has the item
let hasA = arr1.includes('a'); // true

// 11. forEach(callback(element, index, array)) – runs a function on each item (no return)
arr1.forEach((el) => console.log(el));

// 12. map(callback) – creates a new array by transforming each item
let upper = ['a', 'b'].map((e) => e.toUpperCase()); // ['A','B']

// 13. filter(callback) – new array with items that pass the test
let nums = [1, 2, 3, 4];
let evens = nums.filter((n) => n % 2 === 0); // [2,4]

// 14. reduce(callback(acc, current, index, array), initialValue) – reduces to one value
let sum = nums.reduce((acc, n) => acc + n, 0); // 10

// 15. find(callback) – first item that matches
let firstEven = nums.find((n) => n % 2 === 0); // 2

// 16. findIndex(callback) – index of the first match
let evenIndex = nums.findIndex((n) => n % 2 === 0); // 1

// 17. sort(compareFunction?) – sorts in place
let sorted = [3, 1, 2].sort(); // [1,2,3]

// 18. reverse() – reverses in place
let rev = [1, 2].reverse(); // [2,1]

// 19. flat(depth = 1) – flattens nested arrays
let nested = [1, [2, [3]]];
let flat1 = nested.flat();  // [1,2,[3]]
let flat2 = nested.flat(2); // [1,2,3]

// 20. every(callback) – true if all items pass the test
let allPositive = nums.every((n) => n > 0); // true

// 21. some(callback) – true if at least one item passes the test
let hasEvenNum = nums.some((n) => n % 2 === 0); // true

// 22. fill(value, start?, end?) – fills the array with a value
let filled = [1, 2, 3].fill(0); // [0,0,0]

// 23. toString() – converts the array to a string
let str2 = [1, 2].toString(); // "1,2"

// 24. Array.from(iterable, mapFn?, thisArg?) – creates an array from an iterable
let chars = Array.from('abc'); // ['a','b','c']

// 25. Array.isArray(value) – checks if the value is an array
let check = Array.isArray([1, 2]); // true
```

## 19. Functions

- **Parameters** are the names listed in the function definition.
- **Arguments** are the real values passed to the function.
- **Primitives are passed by value** – changing the parameter inside the function does not change the original.
- **Objects are passed by reference** – changing an object property inside the function also changes it outside.

```js
// ✅ 1. Function with parameters (b = 5 is a default argument)
function addNumbers(a, b = 5, c) {
  return a + b + c;
}
console.log("Normal Function:", addNumbers(10, 20, 30));

// ✅ 2. Arrow Function
const multiply = (a, b) => a * b;
console.log("Arrow Function:", multiply(4, 3));

// ✅ 3. Immediately Invoked Function Expression (IIFE) or Self-Invoking
(function () {
  console.log("Hello!! I am a Normal IIFE");
})();
```

## 20. Destructuring & Template Literals

- **Destructuring** – unpacks object properties (or array items) into variables.
- **Template literals** – strings written with backticks `` ` `` that can include variables with `${}`.

```js
// Destructuring: unpack object properties into variables
let { firstName, lastName } = person;

// Template literal
let user = "Mani";
let message = `Hello, ${user}!`;
```

## 21. String Methods

```js
let str = "Hello JavaScript";

// 1. length → string length
console.log(str.length); // 16

// 2. charAt(index) → character at index
console.log(str.charAt(0)); // H

// 3. concat(str1, str2) → joins strings
console.log(str.concat(" is", " awesome")); // Hello JavaScript is awesome

// 4. at(index) → like charAt but supports negative index
console.log(str.at(-1)); // t

// 5. str[index] → bracket notation
console.log(str[0]); // H

// 6. slice(start, end) → extracts part of the string
console.log(str.slice(0, 5)); // Hello

// 7. substring(start, end) → like slice (no negative index)
console.log(str.substring(6, 16)); // JavaScript

// 8. substr(start, length) → deprecated but works
console.log(str.substr(6, 4)); // Java

// 9. toUpperCase()
console.log(str.toUpperCase()); // HELLO JAVASCRIPT

// 10. toLowerCase()
console.log(str.toLowerCase()); // hello javascript

// 11. trim() → removes spaces at both ends
console.log("   Hello   ".trim()); // Hello

// 12. trimStart()
console.log("   Hello".trimStart()); // Hello

// 13. trimEnd()
console.log("Hello   ".trimEnd()); // Hello

// 14. padStart(targetLength, padString)
console.log("5".padStart(3, "0")); // 005

// 15. padEnd(targetLength, padString)
console.log("5".padEnd(3, "0")); // 500

// 16. repeat(count) → repeats the string
console.log("Hi ".repeat(3)); // Hi Hi Hi

// 17. replace(search, replaceValue)
console.log(str.replace("JavaScript", "World")); // Hello World

// 18. replaceAll(search, replaceValue)
console.log("abc abc".replaceAll("abc", "123")); // 123 123

// 19. split(separator)
console.log(str.split(" ")); // ["Hello", "JavaScript"]
```

## 22. Number Methods

```js
let num = 123.456;

// 1. toString() → converts number to string
console.log(num.toString());        // "123.456"
console.log(typeof num.toString()); // string

// 2. toFixed(digits) → rounds to fixed decimal places
console.log(num.toFixed(2)); // "123.46"
console.log(num.toFixed(0)); // "123"
console.log(num.toFixed(5)); // "123.45600"

// 3. Number.parseInt(value) → parses an integer
console.log(Number.parseInt("123.45")); // 123
console.log(Number.parseInt("99px"));   // 99
console.log(Number.parseInt("abc123")); // NaN

// 4. Number.parseFloat(value) → parses a floating-point number
console.log(Number.parseFloat("123.45"));  // 123.45
console.log(Number.parseFloat("99.99px")); // 99.99
console.log(Number.parseFloat("abc123"));  // NaN
```

## 23. JSON

JSON (JavaScript Object Notation) is a plain text format to store, send and receive data.

```js
const sample = {
  "name": "John",
  "age": 30,
  "car": null
};

// ✅ JSON string → JavaScript object
const jsonString = '{"name":"John","age":30,"car":null}';
const jsObject = JSON.parse(jsonString);
console.log(jsObject.name); // John
console.log(jsObject.age);  // 30

// ✅ JavaScript object → JSON string
const newObj = { city: "London", country: "UK" };
const jsonOutput = JSON.stringify(newObj);
console.log(jsonOutput); // {"city":"London","country":"UK"}
```

## 24. Callback vs Higher-Order Function

- A **callback** is a function passed as an argument to another function and run later.
- A **higher-order function** is a function that takes another function as an argument, **or** returns a function.

```js
// Callback
function greetUser(name, callback) {
  console.log("Hello, " + name + "!");
  callback(); // call the function passed as argument
}

function sayGoodbye() {
  console.log("Goodbye!");
}

greetUser("Alice", sayGoodbye);
```

```js
// Higher-order function: returns a function
function multiplyBy(factor) {
  return function (number) {
    return number * factor;
  };
}

const double = multiplyBy(2);
console.log(double(5)); // 10

const triple = multiplyBy(3);
console.log(triple(5)); // 15
```

```js
// Higher-order function: takes a function
function processArray(arr, callback) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(callback(arr[i]));
  }
  return result;
}

function square(num) {
  return num * num;
}

const numbers = [1, 2, 3, 4];
const squares = processArray(numbers, square);
console.log(squares); // [1, 4, 9, 16]
```

- `processArray` is a higher-order function.
- `square` is a callback function passed to it.
- Built-in higher-order functions: `map`, `filter`, `forEach`, `reduce`, `find`.
