//we are introducing a typechecking error
//This is an industrial-grade general-purpose
// This is an industrial-grade general-purpose greeter function:
function greet(person: string, date: Date) {
    console.log(`Hello ${person}, today is ${date}!`);
}

greet("Deborah", new Date());

//tsc --target es2015 forRecentJSversion.ts
//will turn the TS to that specific JS version