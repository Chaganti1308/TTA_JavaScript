const person = {
    name : 'Neeharika',
    age : 25,
    city : 'Hyderabad'
}

const {name,age,city} = person;

console.log(name);
console.log(age);
console.log(city);

const user = {
    username : 'Neeharika',
    userage : 25,
    usercity : 'Hyderabad'
}

const {username,usercity} = user;
console.log(username);
console.log(usercity);
// console.log(userage); // will throw error
console.log(user.userage);

// Renaming variables
const student = {
    name : 'NC',
    grade : 'A',
    city : 'BLR'
};

const {name : studentName, grade:studentGrade, city : studentCity} = student;
console.log(studentName);
console.log(studentGrade);
console.log(studentCity);

const {country = 'India'} = student;
console.log(country);


