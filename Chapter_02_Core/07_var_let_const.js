// var, let,const

var a = 10; // global scope

function test(){
    var b = 30;
    console.log(b);
}

test();
console.log(a);

function printHello() {
    conole.log('Hello..TTA!');
    var a = 20; //local scope
    if(tru){
        var a = 30;
        console.log(a);
    }
    console.log(a);
}

printHello();

// let -- block scope

let x = 10;
console.log(x);

function sayHello(){
    let x = 20;
    console.log(x); // 20
    if(true){
        let x = 30;
        console.log(x); // 30
    }
    console.log(x); // 20

}

// const -- block scope

const pi = 3.14;
console.log(pi);

