/**
 * Grade Calculator
 * A -- 90-100
 * B -- 80-89
 * C -- 70-79
 * D -- 60-69
 * E -- 40-59
 * F -- 0 - 39
 * 
 * 
 */
let grade;
let score = 67;

if(typeof score !== 'number'){
    console.log('The score is not a number');
    return;
}

if(score < 0 || score > 100){
    console.log('Score is <0 ot >100');
    return;
}

if(score >= 90 && score <=100){
    // console.log('Grade : A');
    grade = 'A';
} else if(score >= 80 && score <= 89){
    // console.log('Grade : B');
    grade = 'B';
} else if(score >= 70 && score <=79){
    // console.log('Grade : C');
    grade = 'C';
} else if(score >= 60 && score <=69){
    // console.log('Grade : D');
    grade = 'D';
    
} else if(score >= 40 && score <=59){
    // console.log('Grade : E');
    grade = 'E';
    
} else if(score >= 0 && score <=39){
    // console.log('Grade : F');
    grade = 'F';
    
} else {
    console.log('No mrks specified');
    
}

console.log(`For the score ${score}, you will get Grade : ${grade}`);
