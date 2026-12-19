let testresults = ['pass','fail','pass','error','fail']

// indexOf()
console.log(testresults.indexOf('error'));
console.log(testresults.indexOf('skip')); // -1

// lastIndexOf()
console.log(testresults.lastIndexOf('pass'));

// includes() -- returns true/false
console.log(testresults.includes('error'));
console.log(testresults.includes('skip'));

// find()
let numArray = [10,15,20,25,30,35,40,45];

console.log(numArray.find(num => num > 25));
console.log(numArray.findIndex(num => num > 25));
console.log(numArray.findLast(num => num > 25));
console.log(numArray.findLastIndex(num => num > 25));


