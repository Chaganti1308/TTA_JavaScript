// Closure -- A closure is a function that has access to its own scope, 
// the outer function's scope, and the global scope. 
// It allows a function to remember and access variables 
// from its outer scope even after the outer function has finished executing.

function outer(){
    let message = 'Hello...';
    console.log('Outer Called');
    function inner(){
        console.log(message);
        console.log('Inner Called');
    }

    return inner;
}

let fn_inner = outer();
fn_inner();