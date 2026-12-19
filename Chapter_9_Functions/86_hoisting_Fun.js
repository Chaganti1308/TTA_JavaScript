// hoisting

// function is hoisted

greet('Alice');

function greet(name){
    console.log('Hello'+ name);
}

// function expression is not hoisted

wish('Bob'); // this is not hoisted
const wish = function(name){
    console.log('Good Morning'+ name);
}