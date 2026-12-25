// impure functions

let totalStudents = 10;

function calculatePassPercentage(passed) {
    totalStudents = totalStudents + 5;

    return ((passed / totalStudents) * 100).toFixed(2);
}

console.log(calculatePassPercentage(8)); 
// 53.33

console.log(calculatePassPercentage(8)); 
// 40.00