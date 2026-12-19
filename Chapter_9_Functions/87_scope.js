// Scopes

let env = 'Staging';

function setupConfig(){
    let timeOut = 300;
    console.log('Env : ' + env);
    console.log('Timeout : ' + timeOut);
}

setupConfig();
// console.log(timeOut); // ReferenceError: timeOut is not defined
console.log(env); // 'Staging'


// Example

function outerScope(){
    let x = 10;
    function innerScope(){
        let y = 20;
        console.log(x);
        console.log(y);
        console.log(x + y);
    }
    innerScope();
    console.log(y);
}


outerScope();
console.log(x);