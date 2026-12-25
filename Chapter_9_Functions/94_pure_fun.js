// pure functions

function calculatePassResult (total, passed){
    let result = ((passed / total) * 100).toFixed(2);
    console.log(`The pass percentage is ${result}`);
    return result;
}

console.log(calculatePassResult(10, 8)); // 80.00
console.log(calculatePassResult(10, 2)); // 20.00
console.log(calculatePassResult(10, 5)); // 50.00