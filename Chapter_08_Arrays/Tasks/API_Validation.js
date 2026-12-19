/**
 * 1. Check all responses are successful and return between from 200 to 209 -- every
 * 2. find the first non response code -- find()
 * 3. return all unique error codes -- 
 */

let responses = [200,201,404,500,404,200,503];

// Check all responses are successful -- every
let checkRes = responses.every(r => r >= 200 || r <=299 );
console.log(checkRes);
