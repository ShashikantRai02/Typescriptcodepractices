/* 
1. An interface in typescript is a way to define the structure of an object 
2. it tells the compiler what properties and types an object should have .
3. It is like a   blueprint for objects .
Abstract method- we only signature of the method (there is no implementation)
Syntax- 
interface InterfaceName{

properties 
abstract methods
}
1. Regular properties 
2. Optional properties 
3. Readonly properties and function types .
4. Extending interfaces 
5. Class implements interface  

*/
// ex1. Basic interface
// 1. Regular properties
interface Person {
  name: string;
  age: number;
}
let student: Person = {
  name: "shashikant",
  age: 37,
};
console.log(student.name);
console.log(student.age);
console.log(student); //output--{ name: 'shashikant', age: 37 }
/* 
---output --
shashikant
37
*/
//  ex2. Optional properties(?)
interface Employee {
  eid: number;
  ename: string;
  edepartment?: string; // optional property
}
// object creation
let emp1: Employee = {
  eid: 801,
  ename: "shashi",
};
//emp2 is an object
let emp2: Employee = {
  eid: 108,
  ename: "Ravi",
  edepartment: "IT",
};
console.log(emp1.eid, emp1.ename, emp1.edepartment); // output--801 shashi undefined
console.log(emp2.eid, emp2.ename, emp2.edepartment); // output-- 108 Ravi IT
// ex3. Readonly properties (readonly to prevent modification ) and Function type
interface Book1 {
  title: string;
  readonly isbn: string;
  display(): void; // abstract method
}
let b2: Book1 = {
  title: "Learn Playwright",
  isbn: "123-ABC",
  display() {
    console.log(b2.title, b2.isbn);
  },
};
console.log(b2.title);
console.log(b2.isbn);
b2.display();
/* 
Learn Playwright
123-ABC
Learn Playwright 123-ABC
*/
console.log("After changing values..........");
b2.title = "Learn Typescript";
console.log("After changing title:", b2.title);
/* 

After changing values..........
After changing title: Learn Typescript
*/
//b2.isbn="121-ABB" // Error :cannot assign to 'isbn' because it is a read-only property
// ex4. Extending Interfaces (Inheritance is applicable)
// Parent interface
interface Animal {
  name: string;
}
// Child interface
interface Dog extends Animal {
  color: string;
}
let mydog: Dog = {
  name: "Buddy",
  color: "Black",
};
console.log(mydog.name, mydog.color); // output-- Buddy Black
// ex5. class can extends another class
// Interface can extends another interface
// class can implement interface
interface Animal {
  name: string;
  sound(): void;
}
class Dog implements Animal {
  name: string; // Inherited from interface Animal
  color: string; // property belongs to Dog
  constructor(name: string, color: string) {
    this.name = name;
    this.color = color;
  }
  sound() {
    console.log("bark...");
  }
}
let pet = new Dog("Tommy", "Black");
console.log(pet.name);
console.log(pet.color);
pet.sound();
/* 

Tommy
Black
bark...
*/
