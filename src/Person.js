// Base Class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  getRole() {
    return "I am a Person";
  }
}

// Student Class (inherits Person)
class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }

  getRole() {
    return "I am a Student"; // Method overriding
  }
}

// Teacher Class (inherits Person)
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  getRole() {
    return "I am a Teacher"; // Method overriding
  }
}

export { Person, Student, Teacher };
