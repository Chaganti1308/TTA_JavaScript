// Primitive data types -- call by value

let a = 10;
let b = a;
console.log('Before updating..');
console.log(a);
console.log(b);
b = 99;
console.log('After updating..');
console.log(a);
console.log(b);


// Non-Primitive data types -- call by reference

let obj1 = {
    val1 : 10
}

let obj2 = obj1;

console.log('Before updating..');
console.log(obj1);
console.log(obj2);
obj2.val1 = 99;
console.log('After updating..');
console.log(obj1);
console.log(obj2);