const user = {
    firstName : 'Neeharika',
    lastname : 'Chaganti',

    get fullName(){
        return this.firstName + " " + this.lastname;
    },

    set fullName(name){
        const parts = name.split(' ');
        console.log("First Name : ",parts[0]);
        console.log("Last name : ",parts[1]);
        
    }
}

user.fullName = 'John Smith';