const student = {
    studentName : 'Neeharika',
    studentId : 1001,
    studentGrade : 'A',
    school : 'LST',
    city : 'Hyderabad',
    state : 'Telangana'
}

console.log(Object.keys(student));
console.log(Object.values(student));
console.log(Object.entries(student));
// console.log(Object.assign(student));
console.log(Object.freeze(student));
student.country = 'India';
console.log(student);












