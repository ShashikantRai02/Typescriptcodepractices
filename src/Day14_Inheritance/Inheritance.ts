/* 
Inheritance -
. A class can reuse the properties and methods of another class.
. Inheritance is a mechanism where one class (child) can inherit 
the properties and methods of another class(parent) 
. Inheritance allows you to reuse the functionality of an existing class without rewriting it.
A---properties + methods (Parent class/Base class / Super class)
B extends A -------properties + methods (Child class/derived class /sub class) 

. Method overriding: 
.A subclass/child class can provide a specific implementation of a method that is already 
defined in its superclass.
. The method must have the same name, same return type, and same parameters.



*/
// Parent class
class Car {
  name: string;
  color: string;
  model: string;
  constructor(name: string, color: string, model: string) {
    this.name = name;
    this.color = color;
    this.model = model;
  }
  start() {
    console.log("Car started..");
  }
  stop() {
    console.log("Car stopped..");
  }
  displayInformation() {
    console.log(`Name:${this.name}, Color:${this.color},Model:${this.model}`);
  }
}
// Child class
class Honda extends Car {
  year: number;
  constructor(name: string, color: string, model: string, year: number) {
    super(name, color, model);
    this.year = year;
  }
  // Method overriding
  start() {
    console.log("Honda started....");
  }
  yom() {
    console.log(
      `Name:${this.name},Color:${this.color},Model:${this.model},YOM:${this.year}`,
    );
  }
}
// Child class - Maruthi
class Maruthi extends Car {
  year: number;
  constructor(name: string, color: string, model: string, year: number) {
    super(name, color, model);
    this.year = year;
  }
  //   Method overriding
  start() {
    console.log("Maruthi started...");
  }
  yom() {
    console.log(
      `Name:${this.name},Color:${this.color},Model:${this.model},YOM:${this.year}`,
    );
  }
}
// Usage
//  Create Honda object
let honda = new Honda("Honda", "Yellow", "Honda City", 2025);
console.log(honda.name);
console.log(honda.color);
console.log(honda.model);
console.log(honda.year);
honda.start(); //Honda started ... // called child class method(overrided)
honda.displayInformation(); // invoking parent class
honda.stop(); // Car stopped...// invoke from Parent class
honda.yom(); // invoke from honda class
// Create  Maruthi object
let maruthi = new Maruthi("Maruthi", "Blue", "Suzuki", 2024);
maruthi.start(); // invoke from child class
maruthi.displayInformation();
maruthi.stop(); // invoke from parent
maruthi.yom(); // invoke from child class
//  Parent class variable is holding child class object
let car: Car = new Honda("Honda", "Red", "Honda City", 2026);
car.displayInformation();
car.start();
//car.yom(); // Not accessible yom() defined inside the child class but not these in the parent
/* 

Honda
Yellow
Honda City
2025
Honda started....
Name:Honda, Color:Yellow,Model:Honda City
Car stopped..
Name:Honda,Color:Yellow,Model:Honda City,YOM:2025
Maruthi started...
Name:Maruthi, Color:Blue,Model:Suzuki
Car stopped..
Nmae:Maruthi,Color:Blue,Model:Suzuki,YOM:2024
Name:Honda, Color:Red,Model:Honda City
Honda started....
*/
