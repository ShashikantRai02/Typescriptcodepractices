// Method Overloading and Constructor Overloading in TypeScript
class Calculator {
  //Constructor overloading
  constructor(); // default constructor
  constructor(a: number, b: number); // parameterized constructor
  constructor(a?: number, b?: number) {
    if (a !== undefined && b !== undefined) {
      console.log("Sum of a & b:", a + b);
    } else {
      console.log("Default constructor called ...");
    }
  }

  //Method overloading
  add(a: number, b: number): number;
  add(a: number, b: number, c: number): number;
  add(a: number, b: number, c?: number) {
    if (c !== undefined) {
      return a + b + c;
    } else {
      return a + b;
    }
  }
}
//Usage

//Constructor overloading
let calc1 = new Calculator();
let calc2 = new Calculator(11, 11);
//Method overloading
console.log("Adding 2 numbers from s1:", calc1.add(11, 12));
console.log("Adding 3 numbers from s1:", calc1.add(1, 2, 3));
console.log("Adding 2 numbers from s2:", calc2.add(3, 4));
console.log("Adding 2 numbers from s2:", calc2.add(2, 5, 8));
/* 

Default constructor called ...
Sum of a & b: 22
Adding 2 numbers from s1: 23
Adding 3 numbers from s1: 6
Adding 2 numbers from s2: 7
Adding 2 numbers from s2: 15
*/
