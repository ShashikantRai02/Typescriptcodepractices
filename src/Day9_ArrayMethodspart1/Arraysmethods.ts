let numbers: number[] = [11, 12, 13, 14, 15, 16, 17];
let fruites: string[] = ["apple", "banana", "orange", "mango", "papaya"];
console.log("Numbers Array:", numbers);
console.log("Fruites Array:", fruites);
/* 

Numbers Array: [
  11, 12, 13, 14,
  15, 16, 17
]
Fruites Array: [ 'apple', 'banana', 'orange', 'mango', 'papaya' ]
*/
// length is an attribute (Not a method)
console.log("Size of numbers array:", numbers.length);
console.log("Size of Fruites Array:", fruites.length);
/* 

Size of numbers array: 7
Size of Fruites Array: 5

*/
// 1. push()- adds single/multiple elements to the end of an array
//  Syntax- array.push(element1,...,elementN)
numbers.push(18, 19, 20);
console.log("After push():", numbers);
/* 

After push(): [
  11, 12, 13, 14, 15,
  16, 17, 18, 19, 20
]
*/
//2. pop()- Removes the last element from an array
//  Syntax-- array.pop()
fruites.pop();
console.log("After pop():", fruites);
/* 
After pop(): [ 'apple', 'banana', 'orange', 'mango' ]

*/
fruites.push("Craneberry", "Guava");
console.log("After push():", fruites);
/* 
After push(): [ 'apple', 'banana', 'orange', 'mango', 'Craneberry', 'Guava' ]
*/
let lastfruites = fruites.pop();
console.log("After pop():", fruites);
console.log("Removed Fruit is:", lastfruites);
/* 

After pop(): [ 'apple', 'banana', 'orange', 'mango', 'Craneberry' ]
Removed Fruit is: Guava
*/
// 3. shift()[opposite of pop() ]:Removes the first element from an array
//  Syntax- array.shift()
numbers.shift();
console.log("After shift():", numbers); // removed or delete the 1st element of an array
/* 
After shift(): [
  12, 13, 14, 15, 16,
  17, 18, 19, 20
]
*/
// 4. unshift()- Adds single/multiple elements to the begining of an array
// Syntax : array.unshift(element1,...,elementN)
numbers.unshift(10, 11);
console.log("After unshift():", numbers);
/* 

After unshift(): [
  10, 11, 12, 13, 14,
  15, 16, 17, 18, 19,
  20
]
*/
let firststNumbers = numbers.shift();
console.log("After shift():", numbers);
console.log("First Number:", firststNumbers);
/* 

After shift(): [
  11, 12, 13, 14, 15,
  16, 17, 18, 19, 20
]
First Number: 10
*/
// 5.concat(): combines two or more arrays of same type
// syntax- array.concat(array1,....,arrayN)
let concatresult = numbers.concat([21, 22], [23, 24], [25]);
console.log("Concatenated Array:", numbers);
console.log("Concat Result:", concatresult);
/* 

Concatenated Array: [
  11, 12, 13, 14, 15,
  16, 17, 18, 19, 20
]
Concat Result: [
  11, 12, 13, 14, 15, 16,
  17, 18, 19, 20, 21, 22,
  23, 24, 25
]
*/
//6. slice()- Extracts a section of an array
/* 
starting index starts from Zero 
Ending index will be exclusive or specific or only. Ex. If 3 is Ending index it will consider 2 (3-1=2)
Syntax: array.slice(start,end)
*/
let SLICEops = numbers.slice(2, 5);
//console.log("After slice():", numbers);
/* 
After slice(): [
  11, 12, 13, 14, 15,
  16, 17, 18, 19, 20
]
*/
console.log("After variable result:", SLICEops);
/* 
After variable result: [ 13, 14, 15 ]

*/
// After pop(): [ 'apple', 'banana', 'orange', 'mango', 'Craneberry' ]
let Sliceopsfruit = fruites.slice(1, 4);
console.log("After slice ops Fruit:", Sliceopsfruit);
/* 
After slice ops Fruit: [ 'banana', 'orange', 'mango' ]
*/
// 7. splice()-- Adds/removes elements from an array (From everywhere)
// Syntax- array.splice(start,deletecount,item1,.....,itemN)
console.log("Current elements in fruits array:", fruites);
/* 

Current elements in fruits array: [ 'apple', 'banana', 'orange', 'mango', 'Craneberry' ]
*/
// ex1--only removing
let removedElements = fruites.splice(1, 2); // here 1  is starting index ,
// 2 is represent how many elements to be removed
console.log("After splice(1,2):", fruites);
console.log("Removed elements:", removedElements);
/* 
After splice(1,2): [ 'apple', 'mango', 'Craneberry' ]
Removed elements: [ 'banana', 'orange' ]
*/
// ex2--not removed but added
fruites.splice(1, 0, "Roseberry", "Lime", "carrot");
console.log("After splice(1,0,'Roseberry','Lime','carrot'):", fruites);
/* 

[ 'apple', 'Roseberry', 'Lime', 'carrot', 'mango', 'Craneberry' ]
*/
// ex3.-- both remove and add
fruites.splice(1, 2, "Litchi", "grapes");
console.log("After splice(1,2,'Litchi','grapes'):", fruites);
/* 

After splice(1,2,'Litchi','grapes'): [ 'apple', 'Litchi', 'grapes', 'carrot', 'mango', 'Craneberry' ]
*/
//  8. indexOf()-- Finds the index of an element, If element not found then return -1
//  Syntax- array.indexOf(searchElement) or array.indexOf(searchElement,starting Index)
// ex1-
let carrotIndex = fruites.indexOf("carrot");
console.log("Index of Carrot:", carrotIndex);
/* 
Index of Carrot: 3
*/
// ex2-checking fruit those not in an array
let jaamunindex = fruites.indexOf("Blackjaamun");
console.log("Index of JaamunIndex:", jaamunindex);
/* 
Index of JaamunIndex: -1
*/
// ex3--checking the fruits after 2 or 2nd index
let appleindex = fruites.indexOf("apple", 2);
console.log("Index of apple:", appleindex);
/* 
Index of apple: -1
*/
let mangoindex = fruites.indexOf("mango", 2);
console.log("Index of Mango:", mangoindex);
/* 
Index of Mango: 4
*/
//  9. includes()- checks if an element exists
// true or false
// Syntax- array.includes(searchElement,fromIndex)
let iskiwiexist = fruites.includes("kiwi");
console.log("Is Kiwi exist:", iskiwiexist);
/* 
Is Kiwi exist: false
*/
let isgrapes = fruites.includes("grapes");
console.log("Is Grapes Exist:", isgrapes);
/* 

Is Grapes Exist: true
*/
//  10. toStrinng()-- converts array to string
//  Syntax : array.toString()
console.log("Numbers array:", numbers);
/* 
Numbers array: [
  11, 12, 13, 14, 15,
  16, 17, 18, 19, 20
]
*/
let NumbersString = numbers.toString();
console.log("Converted array to string:", NumbersString);
/* 

Converted array to string: 11,12,13,14,15,16,17,18,19,20
*/
let myarray: string[] = ["k", "r", "i", "s", "h", "a"];
console.log("Original myarray:", myarray);
/* 

Original myarray: [ 'k', 'r', 'i', 's', 'h', 'a' ]
*/
let newstr: string = myarray.toString();
console.log("converted string:", newstr);
/* 

converted string: k,r,i,s,h,a
*/
