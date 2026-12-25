let str = ' I am Neeharika chaganti ';

console.log(str.toLowerCase());
console.log(str.toUpperCase());
console.log(str.trim());
console.log(str.trimStart());
console.log(str.trimEnd());

// split()
let testResults = 'Pass_Fail_Reject_Pass_Fail';
console.log(testResults.split('_'));
console.log(testResults.split('_').join('||'));
console.log(testResults.split('_').join('---'));


let dateParts = ['2026','12','25'];
let date = dateParts.join('-');
console.log(date);



