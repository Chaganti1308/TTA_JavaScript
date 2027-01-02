const account = {
    balance : 1000,

    get currentBalance(){
        return this.balance;
    },

    set deposit(amount){
        if(amount > 0){
            this.balance = this.balance + amount;
        }
        else {
            console.log("Invalid amount");
        }
    }

}

console.log(account.currentBalance);
account.deposit = 500;
console.log(account.currentBalance);
account.deposit = -500;
