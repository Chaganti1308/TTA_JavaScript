// && -- if both cases are true, then only returns true otherwise false
// || -- either one condition is true, returns true, if both are false then returns false


/**
 * a      b      &&     ||
 * true  true    true   true
 * true  false   false  true
 * false true    false  true
 * false false   false  false
 * 

 */

let a = true;
let b = true;

console.log(a && b);
console.log(a || b);
console.log(!a); // reverse of a
