// sort 
let fruits = ['Apple', 'Cherry', 'Dragon','Avacado','Banana'];

console.log(fruits.sort());

let nums = [10,1,20,2]; // ['Ten', 'One','Twenty', 'Two'];

nums.sort((a,b) => a - b);
console.log("Ascending : ",nums);
nums.sort((a,b) => b - a);
console.log("Descending : ",nums);

