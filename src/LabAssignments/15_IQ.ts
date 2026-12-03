// very simple TypeScript program using a function to check whether two strings are anagrams.
/* 
Example
listen and silent → Anagrams
heart and earth
school master and the classroom
inder and friend
hello and world → Not Anagrams
*/
function checkanagram(str1: string, str2: string): boolean {
  // Convert both strings to lowercase
  str1 = str1.toLowerCase();
  str2 = str2.toLowerCase();
  // If length is different, they cannot be anagrams
  if (str1.length !== str2.length) {
    return false;
  }
  // Convert strings to arrays, sort them, and join them
  let sortedstr1 = str1.split("").sort().join("");
  let sortedstr2 = str2.split("").sort().join("");
  //   compares both strings
  return sortedstr1 === sortedstr2;
}
// calling the function
let anagramresult = checkanagram("listen", "silent");
if (anagramresult) {
  console.log("The string are anagrams");
} else {
  console.log("The strings are not anagrams");
}
/* 
The string are anagrams
*/
/* 
Both become the same string after sorting, so they are anagrams.
Important methods to remember
- .toLowerCase() → converts to lowercase
- .length → finds the number of characters
- .split("") → converts string into an array of characters
- .sort() → sorts characters
- .join("") → converts array back to a string
- === → compares two values
Interview shortcut to remember:
Anagram = Same characters + Same number of characters + Different order

*/
/* 
Step-by-step explanation
1. Create a function
function checkAnagram(str1: string, str2: string): boolean

Think of a function like a small machine.

We give the machine two words:
str1 = listen
str2 = silent

The machine checks whether they are anagrams.

string means the input is text.

boolean means the answer will be:
true  → Yes
false → No

2. Convert to lowercase
str1 = str1.toLowerCase();
str2 = str2.toLowerCase();

This makes both words lowercase.

For example:
LISTEN → listen
Silent → silent

This helps us avoid problems with capital letters.
3. Check the length
if (str1.length !== str2.length) {
    return false;
}

.length tells us how many characters are in the word.

For example:
listen → 6 letters
silent → 6 letters

So:
6 !== 6

is false, so we continue.

But:
hello → 5
world → 5

They have the same length, so we continue checking.

If we had:
hello → 5
hi    → 2

They cannot be anagrams.

So we immediately say:
return false;

4. Break the word into letters
str1.split("")

Suppose:
listen

.split("") breaks it into individual letters:
["l", "i", "s", "t", "e", "n"]

Think of it like breaking a word into Lego pieces. 🧱
5. Sort the letters
str1.split("").sort()

Now the letters are arranged alphabetically:
["e", "i", "l", "n", "s", "t"]

Do the same for silent:
silent

becomes:
["e", "i", "l", "n", "s", "t"]

Now both are exactly the same.
6. Join the letters again
.join("")

This puts the letters back together:
["e", "i", "l", "n", "s", "t"]

becomes:
eilnst

So:
sortedStr1 = "eilnst"
sortedStr2 = "eilnst"

7. Compare both strings
return sortedStr1 === sortedStr2;

We ask:
Is "eilnst" equal to "eilnst"?

Yes! ✅

So the function returns:
true

8. Call the function
let result = checkAnagram("listen", "silent");

We give our function two words:
listen
silent

The function checks them and gives us:
true

So:
result = true

9. Finally, print the answer
if (result) {
    console.log("The strings are anagrams");
} else {
    console.log("The strings are not anagrams");
}

Because result is true, we get:
The strings are anagrams

🧠 Easy way to remember for interview
Remember these 4 steps:
1. Convert to lowercase
        ↓
2. Check length
        ↓
3. Sort both strings
        ↓
4. Compare them

In one simple sentence:
Break both words into letters → sort the letters → compare them.

For example:
listen
   ↓
eilnst

silent
   ↓
eilnst

Same → Anagram ✅

This is one of the easiest approaches to explain in a QA/automation interview.
*/
