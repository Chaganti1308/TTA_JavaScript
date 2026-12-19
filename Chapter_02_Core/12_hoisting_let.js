let message ='hello';

if(true){
    console.log(message); // hello // global scope value
}

// if a variable is declared with same name then it is blockscoped

let greet ='hello';

if(true){
    console.log(greet); // hello // global scope value
    let greet = 'hi';
    console.log(greet);
}
