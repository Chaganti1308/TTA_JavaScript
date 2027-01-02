let a = {
    status : 'Pass'
}

console.log(a);

console.log(a.status);
console.log(a['status']);


let b = a;

b.status = 'Fail';
console.log(a.status);
console.log(b.status);