class Student {
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    get marks() {
        return this._marks;
    }

    set marks(value) {
        if (value >= 0 && value <= 100) {
            this._marks = value;
        } else {
            console.log('Invalid marks');
        }
    }
}

const student1 = new Student('NC', 85);

console.log(student1.marks); // 85

student1.marks = 95;
console.log(student1.marks); // 95

student1.marks = 150; // Invalid marks
console.log(student1.marks); // 95