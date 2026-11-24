/* 
Arrays in typescript
--------------------------
An array is a special type of variable that stores multiple values .
The values can be of the same data type or different data types.
Arrays are declared using '[]' or the generic 'Array<T>' type.
Indexing starts from 0 
Arrays are an ordered collection of elements

*/
// Approach 1 - using lateral
let names: string[] = []; // declaration
// Initialization/assigning values
names[0] = "Krisha";
names[1] = "shashikant";
names[2] = "kiran";
names[3] = "shivansh";
names[4] = "ravikant";
console.log(names);
console.log(names[1]);
/* 
[ 'Krisha', 'shashikant', 'kiran', 'shivansh', 'ravikant' ]
shashikant
*/
console.log("##########333Anotherprogram$$$$$$$$$$$$$$$$$$$$$");
let names1: string[] = ["john", "smith", "peter", "scott"]; // declaration + initialization
console.log(names1);
/* 

##########333Anotherprogram$$$$$$$$$$$$$$$$$$$$$
[ 'john', 'smith', 'peter', 'scott' ]
*/
console.log("*************Approach2***********************");
// approach 2- using the generic Array<T>  type
let empNames: Array<string> = [
  "Kalyan",
  "krishna",
  "Rohith",
  "Aswini",
  "Gaurav",
];
let empIDs: Array<number> = [100, 101, 102, 103, 104, 105];
let data: Array<string | number> = [
  "kiya",
  100,
  "Riya",
  101,
  "Jiya",
  102,
  "Shiva",
  103,
  "Rahul",
  104,
];
let mixedData: Array<any> = [1, "john", true, null];
console.log(empNames);
console.log(empIDs);
console.log(empIDs[2]);
/* 

*************Approach2***********************
[ 'Kalyan', 'krishna', 'Rohith', 'Aswini', 'Gaurav' ]
[ 100, 101, 102, 103, 104, 105 ]
 102
*/
// ex2- Iterating using the "for....in" loop (indexes)
console.log("EmployeeID..........");
for (let i in empIDs) {
  console.log(empIDs[i]);
}
/* 
EmployeeID..........
100
101
102
103
104
105
*/
// ex3.  Iterating using the "for...of" loop (values)
console.log("Mixed data....");
for (let value of data) {
  console.log(value);
}
/* 

Mixed data....
kiya
100
Riya
101
Jiya
102
Shiva
103

*/
// ex4: Passing an array to the function
//  search an element in an array using function
// how to pass array as an argument
function Search(ele: number, arr: number[]): boolean {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === ele) {
      return true;
    }
  }
  return false;
}
let arr: number[] = [1, 2, 3, 4, 5, 6, 7];
console.log(Search(2, arr));
console.log(Search(11, arr));
console.log(Search(7, arr));
console.log(Search("s", arr));
/* 
true
false
true
false
*/
//ex5: A function takes an array and returns an array
// parameter also array and return type also array
function capitalizeWords(arr1: string): string[] {
  let result22: string[] = [];
  for (let i = 0; i < arr1.length; i++) {
    result22[i] = arr1[i].toUpperCase();
  }
  return result22;
}
let words: string[] = ["Hi", "Krisha", "Shivansh", "Kiran"];
console.log(capitalizeWords(words));
/* 

[ 'HI', 'KRISHA', 'SHIVANSH', 'KIRAN' ]
*/
