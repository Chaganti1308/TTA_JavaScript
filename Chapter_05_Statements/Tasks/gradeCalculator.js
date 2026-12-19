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

let score = 67;

if(score >= 90 && score <=100){
    console.log('Grade : A');
    
} else if(score >= 80 && score <= 89){
    console.log('Grade : B');
    
} else if(score >= 70 && score <=79){
    console.log('Grade : C');
    
} else if(score >= 60 && score <=69){
    console.log('Grade : D');
    
} else if(score >= 40 && score <=59){
    console.log('Grade : E');
    
} else if(score >= 0 && score <=39){
    console.log('Grade : F');
    
} else {
    console.log('No mrks specified');
    
}