const obj1 = { a:1,b:2};
const obj2 = { c:3,d:4};

const copy = {...obj1};

console.log("Object 1 : ",obj1);
console.log("Object 2 : ",obj2);
console.log("Copy of Object 1 : ", copy);

const merged = {...obj1,...obj2};
console.log('merged : ', merged);

