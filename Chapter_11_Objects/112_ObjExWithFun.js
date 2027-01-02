const config = {};

config.browser = 'Chrome',
config.timeout = 3000;
config.timeout = 5000;

console.log("Before modifying the Object : ",config);
config.operatingSystem = 'Windows';
console.log("After modifying the Object : ",config);
delete config.operatingSystem;
console.log("After deletion of the Object : ",config);


const person = {
    name : 'NC',
    greet : function(){
        console.log(`Hello,..${this.name}`);
        
    }
}

person.greet();