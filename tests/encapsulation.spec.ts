// Encapsulation

class student {
    constructor(){
        let name , marks;
    }

    getName(){
        return this.name;
    }

    setName(name){
        this.name = name;
    }

    getMarks(){
        return this.marks;
    }

    setMarks(marks){
       this.marks = marks;
    }
}

let stu = new student();
stu.setName("Ramya");
stu.setMarks("16");

console.log(stu.getName() , stu.getMarks());