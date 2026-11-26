// ===forEach(),map(),filter(),reduce(),some(),every()==================
/* 
1. forEach()- executes a function once for each array element 
. It takes function as a parameter 
. Syntax- array.forEach(function(currentValue,index,array){
block of code 
})
. currentValue- The current  element being processed in the array 
. index(optional)- The index of the current element being processed in the array 
. array(optional)- The array the current element belongs to.

*/
// ex1- Get index of all the fruites along with value
let fruits: string[] = [
  "apple",
  "banana",
  "cherry",
  "mango",
  "orange",
  "kiwi",
  "guava",
];
console.log("Printing fruits along with index using for loop..");
//  for in loop because i want index
for (let i in fruits) {
  console.log(i, fruits[i]);
}
/* 
output---
Printing fruits along with index using for loop..
0 apple
1 banana
2 cherry
3 mango
4 orange
5 kiwi
6 guava
*/
console.log("Printing fruites along with index using for..each..method");
fruits.forEach(function (stringvalue, index) {
  //console.log(`${stringvalue}`, `${index}`);
  console.log(`${index}`, `${stringvalue}`);
});
/* 
output---
Printing fruites along with index using for..each..method
0 apple
1 banana
2 cherry
3 mango
4 orange
5 kiwi
6 guava
*/
// using arrow function
console.log("Using Arrow function...");
fruits.forEach((stringvalue, index) => {
  console.log(`${index}`, `${stringvalue}`);
  //console.log(index, stringvalue);
});
/* 
---output
Using Arrow function...
0 apple
1 banana
2 cherry
3 mango
4 orange
5 kiwi
6 guava
*/
// ex2- we want to uppercase for this  array
console.log("Uppercase in an array..");
fruits.forEach((stringvalue) => {
  console.log(stringvalue.toUpperCase());
});
/* 
Uppercase in an array..
APPLE
BANANA
CHERRY
MANGO
ORANGE
KIWI
GUAVA


*/
/* 
2. map()- Creates a new array with the result of calling the function on every element of an array 
It takes function as a parameter
Returns the same number of elements that we have in original array.
Syntax- array.map(function(currentvalue,index,array){
block of code
})

*/
// ex1- Get square of all the numbers in an array. ex-[1,2,3] then result should be [1,4,9]
console.log("*************map()fn***********************");
let numbers: number[] = [1, 2, 3, 4, 5, 6];
let squarenumbers = numbers.map(function (numbervalue) {
  return numbervalue * numbervalue;
});
console.log("Squared numbers:", squarenumbers);
console.log("Original array:", numbers);
/* 

*************map()fn***********************
Squared numbers: [ 1, 4, 9, 16, 25, 36 ]
Original array: [ 1, 2, 3, 4, 5, 6 ]
*/
// ex2- Double each number[1,2,3,4,5,6] ------> [2,4,6,8,10,12]
console.log("##########DoubledNUmbers###############33");
let doubleNumbers = numbers.map(function (doubledNumbers) {
  return doubledNumbers * 2;
});
console.log("DOUBLE NUMBERS:", doubleNumbers);
/* 

##########DoubledNUmbers###############33
DOUBLE NUMBERS: [ 2, 4, 6, 8, 10, 12 ]
*/
console.log("******DoublewithArrowfn***");
let $doubleNumber = numbers.map((DoubleDNUMbers) => DoubleDNUMbers * 2); //if you have single return statement
// inside the arrow function then {} and return statement are optional
console.log("Double NUmbers Result:", $doubleNumber);
/* 

******DoublewithArrowfn***
Double NUmbers Result: [ 2, 4, 6, 8, 10, 12 ]
*/
/* 
3.  filter()- creates a new array with all the elements that pass/satisfy the function 
It takes function as a parameter 
Returns either same or fewer number of elements compared to original array.

Synatx - array.filter(function(currentValue,index,array){
block of code
})

*/
// ex1. Get the only even numbers from an array
console.log("*******filterFnoutput*******");
let Filternumber: number[] = [2, 4, 6, 8, 12, 3, 5, 7, 9, 20];
let EvenNumbers = Filternumber.filter(function (FILTernum) {
  return FILTernum % 2 == 0;
});
console.log("Even number:", EvenNumbers);
/* 

*******filterFnoutput*******
Even number: [ 2, 4, 6, 8, 12, 20 ]
*/
console.log("&&&&arrowfnwith filter&&&&&&&&&");
let Evennumbers2 = Filternumber.filter((ffilternum) => ffilternum % 2 == 0);
console.log("EVEn NUMBER:", Evennumbers2);
/* 

&&&&arrowfnwith filter&&&&&&&&&
EVEn NUMBER: [ 2, 4, 6, 8, 12, 20 ]
*/
// ex2. Get the only numbers greater than 3 from an array
console.log("*********Greatornumber***********");
let greaterNumbers = Filternumber.filter((num) => num > 3);
console.log("Numbers Greator than 3:", greaterNumbers);
/* 

*********Greatornumber***********
Numbers Greator than 3: [
  4, 6, 8, 12,
  5, 7, 9, 20
]
*/
/* 
4. reduce()-Applies a function on every element of an array and returns a single value.
Syntax- array.reduce(function(accumulator,currentvalue,index,array){
block of code
})
accumulator- The accumulated value from previous iteration 
currentvalue- The current element being processed .
*/
// ex1. Get the tota(sum) of all the  elements in an array
console.log("*******reducefn**********");
let total = 0;
for (let i = 0; i < Filternumber.length; i++) {
  total = total + Filternumber[i];
}
console.log("Sum of all the numbers:", total);
/* 

*******reducefn**********
Sum of all the numbers: 76
*/
//  using reduce method
console.log("&&&&&&&reducemethod******");
let reduceResult = Filternumber.reduce((total, RDDUCeValue) => {
  return total + RDDUCeValue;
}, 1); // here 1 is default value of accumulator
console.log("Sum of elements in array:", reduceResult);
/* 
&&&&&&&reducemethod******
Sum of elements in array: 76

--
&&&&&&&reducemethod******
Sum of elements in array: 77
*/
console.log("*****Reducenumber*******");
let ReduceNumber = Filternumber.reduce(
  (total, reDuceValue) => total + reDuceValue,
  2,
); // here 2 is default value of accumulator
console.log("Sum of elements in array:", ReduceNumber);
/* 
output---
*****Reducenumber*******
Sum of elements in array: 78
*/
/* 
5. some()- Checks if any element satisfies a condition 
Returns true if at least one element passes the condition , else false
Syntax- array.some(function(currentValue,index,array){
block of code
})
*/
// ex1. Check array contains negative values
console.log("*********someFn******");
let Negativenumber = Filternumber.some((Somevaluecheck) => Somevaluecheck < 0);
console.log("Does array contains negative value:", Negativenumber);
/* 
*********someFn******
Does array contains negative value: false
*/
// ex2. Check array contains positive values
console.log("*********ex2someexample********");
let PositiveNumber = Filternumber.some((element) => element > 0);
console.log("Does array contains Positive values?:", PositiveNumber);
/* 

*********ex2someexample********
Does array contains Positive values?: true
*/
/* 
6. every()- Checks if all elements satisfy a condition 
Returns true if all elements pass the condition , else false 
Syntax- array.every(function(currentValue,index,array){
block of code
})
*/
//  ex1 - check all the even number in ana aaray
console.log("*******every()method******");
let alleven = Filternumber.every((element) => element % 2 == 0);
console.log("Are all numbers are even?:", alleven);
// ex2- check the number is greator than 1 in an array
console.log("********ex2everyFn***********");
let allGreatorthanOne = Filternumber.every((element) => element >= 1);
console.log(
  "Are all the numbers greator than or equal to one?:",
  allGreatorthanOne,
);
// ex3- Check the positive number in an array
console.log("********ex3everyfn******");
let allPositive = Filternumber.every((element) => element > 0);
console.log("Are all the numbers positive?:", allPositive);
/* 

*******every()method******
Are all numbers are even?: false
********ex2everyFn***********
Are all the numbers greator than or equal to one?: true
********ex3everyfn******
Are all the numbers positive?: true
*/
