// HOF

function greet(){
    console.log('Executing greet function');
    console.log('Hello');
}

function execute(callback){
    console.log('Executing Callback Function');
    callback();
}

execute(greet);
