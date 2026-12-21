export default class Student {
    constructor(name, marks) {
        this.name = name,
        this.marks = marks
    }
    getResult() {
        if (this.marks >= 40) {
            return "Pass"
        } else {
            return "Fail"
        }
    }
}
