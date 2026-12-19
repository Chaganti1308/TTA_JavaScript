// iterate

let tests = ['login', 'checkout','search'];

for (let i = 0; i < tests.length; i++) {
    console.log(tests[i]);

}
console.log('---------For...Of---------');

// for...of

for(let test of tests){
    console.log(test);
    
}
console.log('-------forEach------------');

tests.forEach((test,index) =>{
    console.log(`${index} : ${test}`);
    
})

console.log('-----------entries()----------');

for(let[i,test] of tests.entries()){
    console.log(i,test);
    
}

console.log('-----------for in----------');
for(let test in tests){
    console.log(test, '->' ,tests[test]);
    
}