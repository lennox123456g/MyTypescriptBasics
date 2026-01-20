//we are introducing a typechecking error
//This is an industrial-grade general-purpose
// This is an industrial-grade general-purpose greeter function:
function greet(person, date) {
    console.log("Hello ".concat(person, ", today is ").concat(date, "!"));
}
greet("Deborah", new Date());
//You can read that signature as ”greet takes a person of type string, and a date of type Date“.
function greets(person, date) {
    console.log("Hello ".concat(person, ", today is ").concat(date.toDateString(), "!"));
}
greets("Maddison", Date());


//What Changed  
//Our person and date parameters no longer have type annotations.
//Our “template string” - that string that used backticks (the ` character) - was converted to plain strings with concatenations.
