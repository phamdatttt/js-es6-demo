class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  sayHello() {
    console.log(`Xin chào, mình là ${this.name}, năm nay ${this.age} tuổi.`);
  }
}

class Student extends Person {
  constructor(name, age, school) {
    super(name, age);
    this.school = school;
  }
  study() {
    console.log(`${this.name} đang học tại ${this.school}.`);
  }
}

const student = new Student("Đạt", 20, "ĐH NTTU");
student.sayHello();
student.study();
