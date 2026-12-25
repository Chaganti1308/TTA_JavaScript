function calculate(x,y,callback){
    return callback(x,y);
}

let sum = calculate(5,10,(a,b) =>a+b);
let sub = calculate(15,10,(a,b) =>a-b);



console.log(sum);
console.log(sub);