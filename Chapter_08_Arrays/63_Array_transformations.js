let scores = [45, 82, 91,60, 73];

// map
let grades = scores.map(score => score > 70 ? 'Pass' : 'Fail');
console.log(grades);

let addScores = scores.map(s => s+5);
console.log(addScores);


// reduce
let total = scores.reduce((sum,s) => sum + s,0);
console.log(total);


// flat()
let nestedArray = [[1,2],[3,4],[5,6]];
console.log(nestedArray.flat());
