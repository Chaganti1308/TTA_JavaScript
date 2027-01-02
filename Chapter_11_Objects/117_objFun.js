const calculation = {
    value : 0,
    add(n){
        this.value = this.value + n;
        return this;
    },
    sub(n){
        this.value = this.value - n;
        return this;
    }
}

console.log(calculation.add(19));
console.log(calculation.sub(5));
