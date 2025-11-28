// part 1
// Q1: Convert the string "123" to a number and add 7. (0.5 Grade)
function insertAndAdd(str, n) {
    return Number(str) + n;
}
// console.log(insertAndAdd("123", 7));


// Q2: Check if the given variable is falsy and return "Invalid" if it is. (0.5 Grade)
function checkFalsy(value) {
    if (!value) {
        return "Invalid";
    } else {
        return "Valid";
    }
}
// console.log(checkFalsy(0));

// Q3: Use for loop to print all numbers between 1 and 10, skipping even numbers using continue (0.5 Grade)
function printOddNumbers() {
    for (let i = 1; i <= 10; i++) {
        if (i % 2 === 0) {
            continue;
        }
        console.log(i);
    }
}
// printOddNumbers();

// Q4: Create an array of numbers and return only the even numbers using filter method. (0.5 Grade)
function filterEvenNumbers(arr) {
    return arr.filter(n => n % 2 == 0)
}
// console.log(filterEvenNumbers([1, 2, 3, 4, 5]));

// Q5: Use the spread operator to merge two arrays, then return the merged array. (0.5 Grade)
function mergeArrays(arr1, arr2) {
    return [...arr1, ...arr2];
}
// console.log(mergeArrays([1, 2, 3], [4, 5, 6]));

// Q6: Use a switch statement to return the day of the week given a number (1 = Sunday ...., 7 = Saturday). (0.5 Grade)
function dayOfWeek(num) {
    switch (num) {
        case 1:
            return "Sunday";
        case 2:
            return "Monday";
        case 3:
            return "Tuesday";
        case 4:
            return "Wednesday";
        case 5:
            return "Thursday";
        case 6:
            return "Friday";
        case 7:
            return "Saturday";
        default:
            return "Invalid number";
    }
}
// console.log(dayOfWeek(2));

// Q7: Create an array of strings and return their lengths using map method (0.5 Grade)
function arrayOfStringLengths(arr) {
    return arr.map(str => str.length);
}
// console.log(arrayOfStringLengths(['a', 'ab', 'abc']));

// Q8: Write a function that checks if a number is divisible by 3 and 5. (0.5 Grade)
function divisibleBy3And5(num) {
    return (!(num % 3) && !(num % 5)) ? "divisible by both" : "not divisible by both"
}
// console.log(divisibleBy3And5(15));

// Q9: Write a function using arrow syntax to return the square of a number (0.5 Grade)
const squareOfNum = num => num ** 2;
// console.log(squareOfNum(5));

// Q10: Write a function that destructures an object to extract values and returns a formatted string. (0.5 Grade)
function extractValues({ name, age }) {
    return `${name} is ${age} years old`
}
// console.log(extractValues({ name: 'ahmed', age: 25 }));

// Q11: Write a function that accepts multiple parameters (two or more) and returns their sum. (0.5 Grade)
function sum(...nums) {
    let sum = 0;
    nums.map(num => sum += num)
    return sum;
}
// console.log(sum(1, 2, 3, 4, 5));

// Q12: Write a function that returns a promise which resolves after 3 seconds with a 'Success' message. (0.5 Grade)
function delayedSuccess() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve('Success')
        }, 3000);
    })
}
// console.log(await delayedSuccess());

// Q13: Write a function to find the largest number in an array.
function largestNumber(arr) {
    let largestNum = arr[0]
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > largestNum) {
            largestNum = arr[i]
        }
    }
    return largestNum;
}
// console.log(largestNumber([1, 3, 7, 2, 4]));

// Q14: Write a function that takes an object and returns an array containing only its keys. (0.5 Grade)
function objectKeys(obj) {
    return Object.keys(obj)
}
// console.log(objectKeys({ name: "John", age: 30 }));

// Q15: Write a function that splits a string into an array of words based on spaces. (0.5 Grade)
function splitString(str) {
    return str.split(' ')
}
// console.log(splitString('the quick brown fox'));