// find the first non-repeated character in a string write a program this in typescript in simple way using function
function findFirstnonrepeated(str: string): string {
  for (let i = 0; i < str.length; i++) {
    let count = 0;
    for (let j = 0; j < str.length; j++) {
      if (
        str[i] === str[j]
      ) // Are these two characters the same? comparing  the character
      {
        count++;
      }
    }
    if (count === 1) {
      return str[i];
    }
  }
  return "No non-repeated character";
}
let reult = findFirstnonrepeated("aabbcde");
console.log(reult);
/* 
output--
c
*/
/* 

1st for loop- Go through every character one by one."
"Give me the character at position i."--str[i]
1st loop - Which character should I check?"
2nd loop- How many times does this character appear?"
*/
