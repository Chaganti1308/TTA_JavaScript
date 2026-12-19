// function expression
// with no return type and no args

const wish = function(){
    console.log('Grretings of the day!');
    
}

wish();

// with arg no return type 
const greeting = function (name){
    console.log(`Hello, ${name}`);
}

greeting('NC');

// with arg and with return type
const greet = function (name){
    return `Hello, ${name}`;
}

console.log(greet('Chaganti'));
