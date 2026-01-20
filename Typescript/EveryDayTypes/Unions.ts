// UNION TYPES - Simple Explanation
// A union type means "this OR that" - a value can be one of multiple types

// ===========================================
// BASIC UNION TYPE
// ===========================================
// This function accepts EITHER a number OR a string
function printId(id: number | string) {
    console.log("Your ID is: " + id);
}

printId(101);        // ✅ OK - number
printId("202");      // ✅ OK - string
// printId({ myID: 22342 });  // ❌ ERROR - object is not allowed

// You can also write unions on multiple lines:
function printMultiple(value: string | number | boolean) {
    console.log(value);
}

// ===========================================
// THE PROBLEM: Not all methods work on all types
// ===========================================
function printIdWrong(id: number | string) {
    // ❌ ERROR: toUpperCase() only works on strings, not numbers!
    // console.log(id.toUpperCase());
}

// ===========================================
// THE SOLUTION: "Narrowing" - Check the type first
// ===========================================
function printIdCorrect(id: number | string) {
    if (typeof id === "string") {
        // TypeScript knows it's a string here
        console.log(id.toUpperCase());  // ✅ Safe!
    } else {
        // TypeScript knows it's a number here
        console.log(id);  // ✅ Safe!
    }
}

printIdCorrect("abc");  // ABC
printIdCorrect(123);    // 123

// ===========================================
// NARROWING WITH Array.isArray()
// ===========================================
function welcomePeople(x: string[] | string) {
    if (Array.isArray(x)) {
        // x is an array of strings here
        console.log("Hello, " + x.join(" and "));
    } else {
        // x is a single string here
        console.log("Welcome lone traveler " + x);
    }
}

welcomePeople(["Alice", "Bob", "Charlie"]);  // Hello, Alice and Bob and Charlie
welcomePeople("John");                        // Welcome lone traveler John

// ===========================================
// COMMON METHODS - No narrowing needed!
// ===========================================
// If ALL types in the union have the same method, you can use it directly
function getFirstThree(x: number[] | string) {
    // Both arrays and strings have slice(), so no check needed!
    return x.slice(0, 3);
}

console.log(getFirstThree("Hello World"));  // "Hel"
console.log(getFirstThree([1, 2, 3, 4, 5]));  // [1, 2, 3]

// ===========================================
// KEY TAKEAWAYS:
// ===========================================
// 1. Union = "this OR that" (number | string means number OR string)
// 2. Use typeof or Array.isArray() to check which type you have
// 3. If all types share a method, you can use it without checking