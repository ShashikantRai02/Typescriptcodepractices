//IQ Check whether a string is a palindrome in typescript
function checkPalindrome(str: string): boolean {
  let reverse = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reverse = reverse + str[i];
  }
  if (str === reverse) {
    return true;
  } else {
    return false;
  }
}
let name1: string = "nitin"; // madam
if (checkPalindrome(name1)) {
  console.log("Palindrome");
} else {
  console.log("Not a Palindrome");
}
/* 
Palindrome
*/
/* 
Let's understand step by step
1. Create a function
function checkPalindrome(str: string): boolean

Think of a function like a small machine.

We give the machine a word:
madam

The machine checks whether it is a palindrome.
2. Create an empty string
let reverse = "";

At first:
reverse = ""

It is empty because we haven't created the reverse word yet.
3. Start from the last character
for (let i = str.length - 1; i >= 0; i--)

For:
madam

The positions are:
 m   a   d   a   m
 0   1   2   3   4

str.length is 5.

So:
str.length - 1
5 - 1 = 4

We start at position 4, which is the last m.
4. Build the reverse word
reverse = reverse + str[i];

The loop picks characters like this:
m
ma
mad
mada
madam

Finally:
reverse = "madam"

5. Compare the two words
if (str === reverse)

We compare:
str     = madam
reverse = madam

They are the same ✅

So the function returns:
return true;

And we get:
Palindrome

⭐ Easy interview formula
Remember these 3 steps:
1. Reverse the string
2. Compare original and reverse
3. Same → Palindrome

For example:
racecar → racecar → Palindrome ✅

hello → olleh → Not Palindrome ❌
*/
//--
let name3: string = "Shashi";
let age: number = 30;

console.log(name3.length);
console.log(age + 5);
/* 
6
35
*/
//---
