// Q1: What is the difference between forEach and for...of? When would you use each? (0.5 Grade)
console.log(`
forEach is a method that executes a provided function once for each array element,
while for...of is a loop that iterates over iterable objects like arrays, strings, etc.

Use forEach when you want to perform an action on each element of an array or if you need the actions over each element works in parallel
and for...of when you need more control over the iteration process such as breaking out of the loop on a dedicated condition.
`);

// Q2: What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples. (0.5 Grade)
console.log(`
Hoisting
    is a javascript behavior variable declaration be moved to the top of their scope with undefined initial value beofre code execution.
    for example:
    console.log(x); // undefined
    var x = 5;

Temporal Dead Zone (TDZ)
    is the period betweent the start of the scope and the variable declaration where the variable cannot be acceessed within that scope.
    for example:
    console.log(y); // ReferenceError: Cannot access 'y' before initialization
    let y = 10;
`)

// Q3: What are the main differences between == and ===? (0.5 Grade)
console.log(`
    == is loose equality that checks for the value equality only not the type.
    === is a strict equality that checks for both the value and the type equality.
`);

// Q4: Explain how try-catch works and why it is important in async operations. (0.5 Grade)
console.log(`
    try-catch is the mechanism we use to handle errors in our code without crashing the server.
    it is important in the async-await operations because it allows us to catch the errors if happened during the execution without craching the whole application or server.
`)

// Q5: What’s the difference between type conversion and coercion? Provide examples of each. (0.5 Grade)
console.log(`
    in the type conversion we convert value form type to another one manually like:
    let n = String(123); // "123"

    in the type coercion javascript automatically changes the type of value to match the operation default behaviour like:
    let sum = '5' + 10; // "510" as the default behaviour of + operator is concatenation
`);
