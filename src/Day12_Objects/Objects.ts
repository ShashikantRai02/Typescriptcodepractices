// object- object contains properties and behaviour
// object contains variables and methods
//  object is collection of key and value pairs.
/* 
ex. 
employee[variables or properties]- name,designation,salary,department
Methods or function or behaviour - bonus(), getempdetails(),setdetails()
student [variables or properties]- name.studentid,grade
Methods or function or behaviour - getdetails(),setdetails()
Different ways to create  an object in JS/TS
1. using object type- Directly define the values for variable (JS/TS)
2. Inline Type object - we also define the datatype of the keys (TS)
3. using type aliases(JS/TS)
4. Using the classes(latest version in JS ES16/TS)


*/
// 1. using "object" type- Directly define the values for variable (JS/TS)
// The typescript "object" type represents all values that are  not in primitive types
/* let employee: object = {
  name: "shashikant",
  age: 37,
  salary: 50000,
  job: "engineer",
};
 */
let employee = {
  name: "shashikant",
  age: 37,
  salary: 50000,
  job: "engineer",
  getDetails: function () {
    //console.log(this.name, this.age, this.salary, this.job);
    return `${this.name} is a ${this.job} earning ${this.salary} `;
  },
};
console.log(typeof employee); // object
// 1. accessing object - approach 1 (using . dot notation)
console.log(employee.name, employee.age, employee.salary, employee.job);
/* 
shashikant 37 50000 engineer
*/
console.log(employee.getDetails());
/* 

shashikant is a engineer earning 50000 
*/
// 2. accessing object -approach 2 (using bracket notation)
console.log(
  employee["name"],
  employee["age"],
  employee["salary"],
  employee["job"],
);
console.log(employee["getDetails"]());
/* 

shashikant 37 50000 engineer
shashikant is a engineer earning 50000 
*/
// Modify the value
employee.job = "Manager";
//employee["job"] = "IT Manager";
console.log("After modified:", employee.job);
/* 

After modified: Manager
*/
// 2. Inline Type object - we also define the datatype of the keys (TS)
let student: {
  name: string;
  age: number;
  grade: string;
  getSummary: () => string;
} = {
  name: "krisha",
  age: 5,
  grade: "A",
  getSummary: function () {
    return `${this.name} is ${this.age} years old and scored grade ${this.grade}`;
  },
};
console.log(student.getSummary());
/* 

krisha is 5 years old and scored grade A
*/
// Problem with Inline Type object: need to repeat structure for every  object
let student1: {
  name: string;
  age: number;
  grade: string;
  getSummary: () => string;
} = {
  name: "Marry",
  age: 20,
  grade: "A",
  getSummary: function () {
    return `${this.name} is ${this.age} years old and scored grade ${this.grade}`;
  },
};
console.log(student1.getSummary());
/* 

Marry is 20 years old and scored grade A
*/
// 3. using type aliases(JS/TS): allows creating a new name for an existing type.
// ex1.
type Product = {
  name: string;
  price: number;
  getInfo: () => string;
};
let book1: Product = {
  name: "Learn TS",
  price: 500,
  getInfo: function () {
    return `${this.name} costs ${this.price}`;
  },
};
let book2: Product = {
  name: "Learn Java",
  price: 1000,
  getInfo: function () {
    return `${this.name} costs ${this.price}`;
  },
};
let book3: Product = {
  name: "Lean JS",
  price: 999,
  getInfo: function () {
    return `${this.name} costs ${this.price}`;
  },
};
console.log(book1.getInfo());
console.log(book2.getInfo());
console.log(book3.getInfo());
/* 

Learn TS costs 500
Learn Java costs 1000
Lean JS costs 999
*/
// ex2. Intersection types
type Personal = {
  name: string;
  age: number;
};
type Contact = {
  email: string;
  phoneNumber: number;
};
type Candidate = Personal &
  Contact & {
    getContactInfo: () => string;
  };
let cand: Candidate = {
  name: "Shashikant Rai",
  age: 37,
  email: "shashi@gmail.com",
  phoneNumber: 2345345678,
  getContactInfo: function () {
    return `${this.name} can be contacted at ${this.email} or ${this.phoneNumber}`;
  },
};
console.log(cand.getContactInfo());
/* 

Shashikant Rai can be contacted at shashi@gmail.com or 2345345678
*/

// 4. Using the classes(latest version in JS ES16/TS)
class Person {
  ssn: string;
  firstName: string;
  lastName: string;
  constructor(ssn: string, firstName: string, lastName: string) {
    this.ssn = ssn;
    this.firstName = firstName;
    this.lastName = lastName;
  }
  getFullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
  getDetails(): string {
    return `SSN:${this.ssn},Name: ${this.getFullName()}`;
  }
}
// object creation
let person1 = new Person("53543342", "krisha", "rai");
console.log(person1.getDetails());
let person2 = new Person("75678765", "Neeraj", "Rai");
console.log(person2.getDetails());
let person3 = new Person("213434554", "Shivansh", "Rai");
console.log(person3.getDetails());
/* 

SSN:53543342,Name: krisha rai
SSN:75678765,Name: Neeraj Rai
SSN:213434554,Name: Shivansh Rai
*/
