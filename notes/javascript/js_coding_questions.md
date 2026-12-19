## 1. Flatten an Array

Turn a nested array into one flat array, using recursion.

```js
let nestedArray = [1, [2, [3, 4], 5, 6]];
let flattenedArray = [];

function flattenArray(array) {
  for (const item of array) {
    if (Array.isArray(item)) {
      flattenArray(item);
    } else {
      flattenedArray.push(item);
    }
  }
}

flattenArray(nestedArray);
console.log(flattenedArray); // [1, 2, 3, 4, 5, 6]
```

## 2. Count the Occurrences of Each Item in an Array

Count how many times each item appears.

```js
// Using a for loop
let duplicateFruits = ["apple", "apple", "mango", "banana", "banana", "banana"];
let occurrences = {};

for (const fruit of duplicateFruits) {
  occurrences[fruit] = (occurrences[fruit] || 0) + 1;
}

console.log(occurrences); // { apple: 2, mango: 1, banana: 3 }
```

```js
// Using reduce
let duplicateFruits = ["apple", "apple", "mango", "banana", "banana", "banana"];

let occurrences = duplicateFruits.reduce((acc, fruit) => {
  acc[fruit] = (acc[fruit] || 0) + 1;
  return acc;
}, {});

console.log(occurrences); // { apple: 2, mango: 1, banana: 3 }
```

## 3. First Non-Repeating Character in a String

Find the first character that appears only once.

```js
let inputString = 'mmaanniivvell';
let charFrequency = {};

// Step 1: Build character frequency map
for (let character of inputString) {
  charFrequency[character] = (charFrequency[character] || 0) + 1;
}
console.log("Character Frequencies:", charFrequency);

// Step 2: Find and log the first non-repeating character
for (let character of inputString) {
  if (charFrequency[character] === 1) {
    console.log("First non-repeating character:", character);
    break; // Stop after finding the first one
  }
}

// Character Frequencies: { m: 2, a: 2, n: 2, i: 2, v: 2, e: 1, l: 2 }
// First non-repeating character: e
```

## 4. Reverse a String

Reverse a string without using `reverse()`.

```js
let originalString = "Manivel";
let reversedString = "";

for (const character of originalString) {
  reversedString = character + reversedString;
}

console.log("Reversed String:", reversedString); // Reversed String: levinaM
```

## 5. Remove Duplicates from an Array

Keep only the unique items.

```js
// Using a for loop
let duplicateFruits = ["apple", "apple", "mango", "banana", "banana", "banana"];
let uniqueFruits = [];

for (const fruit of duplicateFruits) {
  if (uniqueFruits.indexOf(fruit) === -1) {
    uniqueFruits.push(fruit);
  }
}

console.log("Unique Fruits:", uniqueFruits); // Unique Fruits: [ 'apple', 'mango', 'banana' ]
```

```js
// Using reduce
const modifiedArrayNew = duplicateFruits.reduce((acc, item) => {
  if (!acc.includes(item)) {
    acc.push(item);
  }
  return acc;
}, []);

console.log("Unique Fruits:", modifiedArrayNew); // Unique Fruits: [ 'apple', 'mango', 'banana' ]
```

## 6. Reverse the Words in a Sentence

Reverse the order of the words, not the letters.

```js
let sentence = "Hi this is manivel".split(' ');
let reversedSentence = "";

for (let word of sentence) {
  reversedSentence = word + " " + reversedSentence;
}

console.log(reversedSentence.trim()); // manivel is this Hi
```

## 7. Check if a String is a Palindrome

A palindrome reads the same forwards and backwards.

```js
let string = "madam";
let reversedString = "";

for (let char of string) {
  reversedString = char + reversedString;
}

if (reversedString === string) {
  console.log("Palindrome");
} else {
  console.log("Not a palindrome");
}
```
