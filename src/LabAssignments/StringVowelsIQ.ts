// Write a TypeScript function to count vowels in "Shashikant" or "Programming".
// vowel-counting program using a TypeScript function in a simple way.
function countVowels(str: string): number {
  let count: number = 0;
  for (let i = 0; i < str.length; i++) {
    let ch = str[i].toLowerCase();
    if (ch === "a" || ch === "e" || ch === "i" || ch === "o" || ch === "u") {
      count++;
    }
  }
  return count;
}
// Function call
let vowelsresult = countVowels("Shashikant");
console.log("Countvowelsnumber:", vowelsresult);
/* 
Countvowelsnumber: 3
*/
