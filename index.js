// Problem 1: Reverse a String
// Write a function that takes a string and returns it reversed.

// Example:

// Input: "hello"
// Output: "olleh"

const ReversedString = (string) => {
  let reverseString = "";

  for (let i = string.length - 1; i >= 0; i--) {
    reverseString += string[i];
  }
  return reverseString;
};

console.log(ReversedString("hello"));


// Problem 2: Count Vowels in a String
// Write a function that counts how many vowels (a, e, i, o, u) are in a given string.

// Example:

// Input: "programming"
// Output: 3

const vowelCounter = (str) => {
  let count = 0;
  let vowels = "aeiou";
  for (const ch of str.toLowerCase()) {
    if (vowels.includes(ch)) {
      count++;
    }
  }
  return count;
};

console.log(vowelCounter("programming"));


// Problem 3: Check for Palindrome
// Write a function that checks if a string is a palindrome (reads the same forward and backward).

// Example:

// Input: "madam"
// Output: true
// Input: "hello"
// Output: false

const checkPallindrome = (str3) => {
  let reversed = ReversedString(str3);
  if (str3 === reversed) {
    return true;
  }
  return false;
};

console.log(checkPallindrome("madam"));

// Problem 4: Find the Maximum Number
// Write a function that takes an array of numbers and returns the largest number.
// Example:

// Input: [5, 1, 9, 3]
// Output: 9

const findMax = (arr) => {
  let maxNum = arr[0];

  for (const num of arr) {
    if (num > maxNum) {
      maxNum = num;
    }
  }

  return maxNum;
};

console.log(findMax([5, 1, 9, 3]));

// Problem 5: Remove Duplicates from an Array
// Write a function that removes all duplicate numbers from an array.

const withDupArr = [1, 2, 2, 3, 4, 4];

const uniqueArray = [...new Set(withDupArr)];

console.log(uniqueArray);

// Problem 6: Sum of All Numbers in an Array
// Write a function that returns the sum of all numbers in an array.

const sum = (arr) => {
  let value = 0;
  for (let i = 0; i < arr.length; i++) {
    value += arr[i];
  }
  return value;
};

console.log(sum([1, 2, 3, 4]));

// Problem 7: Find Even Numbers in an Array
// Write a function that returns all even numbers from a given array.

const findEvenArr = (arr) => {
  let evenArr = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      evenArr.push(arr[i]);
    }
  }
  return evenArr;
};

console.log(findEvenArr([1, 2, 3, 4, 5, 6]));

// Problem 8: Capitalize First Letter of Each Word
// Write a function that capitalizes the first letter of each word in a string.

const CapitalizeFirstLetter = (str) => {
  const splitStr = str.split(" ");
  for (let i = 0; i < splitStr.length; i++) {
    splitStr[i] = splitStr[i][0].toUpperCase() + splitStr[i].slice(1);
  }
  return splitStr.join(" ");
};

console.log(CapitalizeFirstLetter("hello world"));


// Problem 9: Find the Factorial of a Number
// Write a function that calculates the factorial of a number using a loop.

// Example:

// Input: 5
// Output: 120

const FactorialNum = (num) => {
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result = result * i;
  }
  return result;
};

console.log(FactorialNum(5));


// Problem 10: PingPong Challenge
// Write a function that prints numbers from 1 to 20.


// Example:

// For multiples of 3, print "Ping"
// For multiples of 5, print "Pong"
// For multiples of both 3 and 5, print "PingPong"
// If the number is not a multiple of 3 or 5, print the number itself
// Example Output:

// 1, 2, Ping, 4, Pong, Ping, 7, 8, Ping, Pong, 11, Ping, 13, 14, PingPong, 16 …..

const pingPong = () => {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
};
pingPong();