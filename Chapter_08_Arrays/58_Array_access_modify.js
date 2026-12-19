// Access & Modify
// index -- 0,1,2,3,4,5...
//           -n,...-3,-2,-1

let status = ['Pass', 'Fail', 'Skip'];

// Accessing
console.log(status[0]);
console.log(status[1]);
console.log(status[2]);
console.log(status[-3]);

// Modifying
console.log('Before Modifying : ', status);

status[1] = 'Blocked';
console.log('After Modifying : ', status);
