/* 
string - Text value or a combination of characters 
1. Single Quote- String Literal ('SingleQuote')
2. Double Quote- String Literal ("DoubleQuote")
3. backtick(``)- String Template - `When we try to use a string variable 
inside another string value ${variable}`
Index in string starts with 0 
'' or " " or ``(backtick)

*/
// Declaration of strings
let str1: string = "This is a string with single quote";
let str2: string = "This is a string with double quote";
let str3: string = `This is a string with backtick`;
console.log(str1);
console.log(str2);
console.log(str3);
/* 
output--
This is a string with single quote
This is a string with double quote
This is a string with backtick
*/
// When to use back tick ``
let numo: number = 22;
console.log("Number is:", numo); // valid
console.log("Number is: ${numo}"); // Not valid
console.log("Number is:${numo}"); // Not valid
console.log(`Number is:${numo}`); // valid
/* 
output--
Number is: 22
Number is: ${numo}
Number is:${numo}
Number is:22
*/
// String methods
let str: string = "hello krisha shivansh";
// 1. length- find the length of a string (how many number of characters)
console.log("Length of a string:", str.length);
/* 
Length of a string: 21

*/
// 2. toUpperCase() and toLowerCase()
console.log("Upper Case:", str.toUpperCase());
/* 
Upper Case: HELLO KRISHA SHIVANSH

*/
console.log("Lower Case:", str.toLowerCase());
/* 
Lower Case: hello krisha shivansh

*/
//3. charAt() and indexOf()
//  charAt()- Return a string based on provide an index, indexOf()-Return an index based on provide string
console.log("Character  at 4th index:", str.charAt(4));
/* 
Character  at 4th index: o
*/
console.log("Index of Type:", str.indexOf("krisha"));
/* 
Index of Type: 6
*/
// 4. substring(starting index,ending index)
// ending index is exclusive means n-1 , 5-1=4
console.log(str.substring(0, 5));
/* 
output
hello
*/
/* 
Length of a string: 21
Upper Case: HELLO KRISHA SHIVANSH
Lower Case: hello krisha shivansh
Character  at 4th index: o
Index of Type: 6
hello
*/
// 5. includes() - returns true or false (boolean)
//  string value is case sensitive
console.log(str.includes("abcd"));
console.log(str.includes("krisha"));
console.log(str.includes("h"));
console.log(str.includes("KRISHA"));
/* 

false
true
true
false
*/
// 6. startsWith() and endsWith() ---> returns a boolean value (true/false)
console.log("Starts with:", str.startsWith("hello"));
console.log("Ends with:", str.endsWith("h"));
console.log("Ends with abcs:", str.endsWith("abcd"));
/* 
output--
Starts with: true
Ends with: true
Ends with abcs: false
*/
// 7. replace() - replace particular string from A to B
console.log("Replaced string:", str.replace("shivansh", "World"));

/* 

Replaced string: hello krisha World
*/

// 8. split()- break the string into multiple parts based on the delimeter, returns an array
// ex1-
let words: string[] = str.split("    ");
console.log("After spliting string:", words);
/* 

After spliting string: [ 'hello krisha shivansh' ]
*/
// ex2.
// Based on the delimeter extract the values from an array
// break the string based on the delimeter
// based on the comma , split everythings
let mystring: string = "abcd@gmail.com,stcxyz";
let arr = mystring.split(",");
console.log("email:", arr[0]);
console.log("passwprd:", arr[1]);
/* 

email: abcd@gmail.com
passwprd: stcxyz
*/
// 9. trim(),trimStart(),trimEnd()
let mystring1: string = "     welcome to   india     ";
console.log("Original string:", mystring1);
console.log("trim string:", mystring1.trim());
console.log("trimStart string:", mystring1.trimStart());
console.log("trimEnd string:", mystring1.trimEnd());
/* 

output---
Original string:      welcome to   india     
trim string: welcome to   india
trimStart string: welcome to   india     
trimEnd string:      welcome to   india
*/
// 10. concat() - Adding or concatinating the two or more string
str1 = "welcome";
str2 = "to india";
str3 = "and visit Tajmahal agra";
console.log("After concatenation:", str1.concat(str2));
console.log("After concatenation:", str1 + str2 + str3);
console.log("welcome".concat("to india"));
console.log(str1.concat(str2).concat(str3));
/* 
output--
After concatenation: welcometo india
After concatenation: welcometo indiaand visit Tajmahal agra
welcometo india
welcometo indiaand visit Tajmahal agra
*/
// Important- Concept of string immutability (immutable - cannot change original)
let numo2: number = 45;
let result22: number = numo2 + 5;
console.log("Result22:", result22);
console.log(numo2);
/* 
Result22: 50
45
still original values is same
*/
str1 = "welcome";
let modifiedstring = str1.concat("to Bangalore");
console.log("STR1:", str1);
console.log(modifiedstring);
/* 

STR1: welcome
welcometo Bangalore
*/
//  Multiline string - for writing of multiline strinng using backtick ``
let multiline: string = `welcome
                               to Lucknow`;
console.log(multiline);
/* 

welcome
                               to Lucknow
*/
