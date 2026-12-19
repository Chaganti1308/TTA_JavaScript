/*
Classifies the traingle based on inputs.
3 inpt values represents the side lengths
All 3 sides are equal -- Equilateral triangle
Exactly 2 sides are equal -- Isosceles
No sides are equal -- Scalene


Use if - else
 */

let side1 = 80;
let side2 = 60;
let side3 = 40;

if( side1 === side2 === side3){
    console.log('Equilateral Triangle');
    
} else if (side1 == side2 || side2 == side3 || side3 == side1){
    console.log('Isoscles Triangle');
    
} else if (side1 !== side2 !== side3){
    console.log('Scalene Triangle');
    
} else {
    console.log('No Triangle is specified');
    
}
