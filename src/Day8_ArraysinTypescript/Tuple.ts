/* 
Tuples in typescript: 
A tuple is a fixed-length   array where each element has a specific type.
It helps in storing multiple fields of different data types together.
*/
//  ex1- tuple with 2 values of string,number
let person: [string, number] = ["shashikant", 105];
console.log(person);
console.log(person[0]);
console.log(person[1]);
/* 
--- output--
[ 'shashikant', 105 ]
shashikant
105
*/
//  ex2: Tuple with multiple values
let user: [number, string, boolean, number, string] = [
  101,
  "shashi",
  true,
  102,
  "Ravikant",
];
console.log(user);
/* 

[ 101, 'shashi', true, 102, 'Ravikant' ]
*/
//  ex3- Iterating over a tuple using a traditional for loop
console.log("using traditional for loop.......");
for (let i = 0; i < user.length; i++) {
  console.log(user[i]);
}
/* 
output---
using traditional for loop.......
101
shashi
true
102
Ravikant
*/
// ex4- Iterating using a for ...in loop (index-based iteration )
console.log("using for in loop ");
for (let i in user) {
  console.log(user[i]);
}
/* 
output--
using for in loop 
101
shashi
true
102
Ravikant
*/
//  ex5- Iterating using a for of loop (value - based iteration)
console.log("using for of loop...");
// value is a variable name
for (let value of user) {
  console.log(value);
}
/* 

output--
using for of loop...
101
shashi
true
102
Ravikant
*/
//  ex6. Tuple Array (Array of Tuples)
let students: [number, string][] = [
  [101, "STC"],
  [106, "TTC"],
  [105, "CTC"],
  [103, "PTC"],
];
console.log(students.length); // o/p- 4
console.log(students[1]);
let tresult = students[0];
console.log(tresult[0]);
console.log(tresult[1]);
/* 
output---
[ 106, 'TTC' ]
 101
STC
*/
