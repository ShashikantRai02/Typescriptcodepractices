//  Find consonants Write a TypeScript function to count consonants in "Shashikant".
function countconsonants(str: string): number {
  let count: number = 0;

  for (let i = 0; i < str.length; i++) {
    let ch = str[i].toLowerCase();

    if (ch != "a" && ch != "e" && ch != "i" && ch != "o" && ch != "u") {
      count++;
    }
  }

  return count;
}

// Function call
let consonantresult = countconsonants("Shashikant");

console.log("consonants:", consonantresult);
/* 
consonants: 7
*/
