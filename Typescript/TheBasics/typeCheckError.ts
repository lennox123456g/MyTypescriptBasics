//we are introducing a typechecking error
//This is an industrial-grade general-purpose
// This is an industrial-grade general-purpose greeter function:
function greet(person: string, date: Date) {
    console.log(`Hello ${person}, today is ${date}!`);
}

greet("Deborah", new Date());
//You can read that signature as ”greet takes a person of type string, and a date of type Date“.


function greets(person: string, date: Date) {
  console.log(`Hello ${person}, today is ${date.toDateString()}!`);
}
 
greets("Maddison", Date());

//This second one returns an error becuase Date returns a string 
//we overcome this uind new Date  which we use in the first 

//Keep in mind, we don’t always have to write explicit type annotations


//Run tsc typeCheckError.ts to create a javaScript file from this  to
//Our person and date parameters no longer have type annotations.
//Our “template string” - that string that used backticks (the ` character) - was converted to plain strings with concatenations.

//This was DOWNWELLING ,TYPESCRIPT CHANGES TO OLD VERSIONED JAVASCRIPT , BUT IT CAN BE CHANGED TO RECENT JAVASCRIPT USING
//by using the target option. Running with --target es2015 changes TypeScript to target ECMAScript 2015, 
// meaning code should be able to run wherever ECMAScript 2015 is supported.