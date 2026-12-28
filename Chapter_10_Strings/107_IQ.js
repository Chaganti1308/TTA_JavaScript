// Interview Questions

// Q1
let url = 'https://staging.myapp.com/dashboard/';

console.log(url.includes('staging'));
console.log(url.startsWith('https'));
console.log(url.endsWith('/dashboard/'));

// Q2

// let log = '[ERROR] 2024-03-07 TestCase : login - Status:500';
// let status = log.match(/Status :(\d+)/)[1];
// console.log(status);


// Q3

let env = "staging";
let module = 'auth';
let count = 7;
let testId = `${env}_${module}_${String(count).padStart(3,0)}`;
console.log(testId);

// Q4
let actual = ' PASS ';
let expected = 'pass';

console.log(actual.trim().toLowerCase() === expected);

// Q5
let a = {status : "pass"};
let b = a;
b.status = 'fail';
console.log(a.status);
console.log(b.status);



