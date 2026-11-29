/* 
. super() -- used to invoke immediate parent class constructor 
. super() -- used to invoke immediate parent class method 
. super()-- cannot be used to invoke the parent class property, (In java, it is possible)

*/
class Parent {
  num: number = 20;
  constructor() {
    console.log("This is parent class constructor.....");
  }
  display() {
    console.log("this is display() method from parent class...");
  }
}
class Child extends Parent {
  num: number = 25; // properties or variable overriden
  constructor() {
    super(); // this will call parent class constructor (must be called)
    console.log("This is child class constructor...");
  }
  show() {
    /* //console.log(super.num); // parent's num // TS doesn't support super.num to access parent class
    properties directly like java does. */
    console.log(this.num); // 25 output
    console.log("This is show() method from the child class....");
  }
  // overrided method
  display() {
    super.display(); // this will invoke parent class method
    console.log("This is display() method from child class...");
  }
}
let c1 = new Child();
/* 
This is parent class constructor.....
This is child class constructor...
*/
c1.show(); // child class invoked
/* 
This is parent class constructor.....
This is child class constructor...
This is show() method from the child class....
*/
/* 
This is parent class constructor.....
This is child class constructor...
25
This is show() method from the child class....
*/
c1.display(); // child class invoked
/* 

This is parent class constructor.....
This is child class constructor...
25
This is show() method from the child class....
This is display() method from child class...
*/
/* 

This is parent class constructor.....
This is child class constructor...
25
This is show() method from the child class....
this is display() method from parent class...
This is display() method from child class...
*/
