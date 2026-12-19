// arrow function

const greet = () => {
    console.log('I am NC');
    
}

greet();

const wish = () => 'Morning..!';
console.log(wish());

const wishes = (name) => `Morning..! ${name}`;
console.log(wishes('Alice'));

const doubleIt = n => n * 2;
console.log(doubleIt(5));

const getResult = (score) => {
    if(score >= 60) return 'Pass';
    return 'Fail';
} 

console.log('Result : ' + getResult(80));
console.log('Result : ' + getResult(50));