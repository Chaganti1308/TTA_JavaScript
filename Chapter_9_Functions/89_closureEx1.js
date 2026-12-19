function makeCounter(counter = 0){
    let count = counter;

    // function increment(){
    //     count++;
    // }
    // function decrement(){
    //     count--;
    // }
    // function getValue(){
    //     return count;
    // }
    return {
        increment() {count++;},
        decrement() {count--;},
        getValue() {return count;}
    }
}

let counter = makeCounter(0);
console.log(counter.getValue());
counter.increment();
counter.increment();
counter.increment();
counter.increment();
console.log(counter.getValue());
counter.decrement();
console.log(counter.getValue());