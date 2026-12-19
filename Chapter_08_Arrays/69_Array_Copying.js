// shallow copy VS Deep Copy

let original = [1,2,3];
console.log("Original Array : ",original);

let copy1 = [...original];
console.log("Copy1 : ",copy1);

let copy2 = original.slice();
console.log("Copy2 : ",copy2);

let copy3 = Array.from(original);
console.log("Copy3 : ",copy3);

copy1.push(4,5);
console.log("Updated Copy1 : ", copy1);

// Deep copy
original.push(10);
console.log(original);
console.log(copy1);
