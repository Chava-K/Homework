class Person {
    constructor(firstName, lastName, age) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
    }
    toString() {
        if (this.constructor === Person) {
            console.log(`First: ${this.firstName} Last: ${this.lastName} Age: ${this.age}`);
        }
        else return `First: ${this.firstName} Last: ${this.lastName} Age: ${this.age}`;
    }
}
class Student extends Person {
    constructor(firstName, lastName, age, grade) {
        super(firstName, lastName, age);
        this.grade = grade;
    }
    toString() {
        const personInfo = super.toString();
        console.log(`${personInfo} Grade: ${this.grade}`);
    }
}
const John = new Person('John', 'Doe', '21');
const Jane = new Student('Jane', 'Doe', '35', '100');
John.toString();
Jane.toString();
