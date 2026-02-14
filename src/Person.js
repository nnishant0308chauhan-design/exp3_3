// Base Class
class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  getRole() {
    return "Person";
  }

  getDetails() {
    return `${this.name}, Age: ${this.age}, Role: ${this.getRole()}`;
  }
}

// Student Class (Inheritance)
class Student extends Person {
  constructor(name, age, grade) {
    super(name, age);
    this.grade = grade;
  }

  // Method Overriding
  getRole() {
    return "Student";
  }

  getDetails() {
    return `${this.name}, Age: ${this.age}, Grade: ${this.grade}, Role: ${this.getRole()}`;
  }
}

// Teacher Class (Inheritance)
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  // Method Overriding
  getRole() {
    return "Teacher";
  }

  getDetails() {
    return `${this.name}, Age: ${this.age}, Subject: ${this.subject}, Role: ${this.getRole()}`;
  }
}

export { Person, Student, Teacher };
