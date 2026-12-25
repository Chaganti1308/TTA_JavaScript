function calculate(x,y,callback){
    return callback(x,y);
}

let sum = calculate(5,10,function(a,b){
    return a+b;
});

let sub = calculate(15,10,function(a,b){
    return a-b;
});

console.log(sum);
console.log(sub);