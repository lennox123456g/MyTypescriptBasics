//optional  object properties
//we  use a ?
function printName(obj: { first: string; last?: string }) {
  // Error - might crash if 'obj.last' wasn't provided!
  console.log(obj.last.toUpperCase());
//'obj.last' is possibly 'undefined'.   //the error result in terminal

  if (obj.last !== undefined) {
    // OK
    console.log(obj.last.toUpperCase());
  }
 
// A safe alternative using modern JavaScript syntax:
console.log(obj.last?.toUpperCase());
}