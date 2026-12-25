function greet(name){
    console.log('Hello ' + name);
}

function processUser(callback){
    let name = 'John';
    callback(name);
}

processUser(greet);