//  Longest Substring Without Repeating Characters
function longestSubstring1(str: string): number {
  let maxLength = 0;
  for (let i = 0; i < str.length; i++) {
    let uniqueChars = new Set<string>();
    for (let j = 1; j < str.length; j++) {
      if (uniqueChars.has(str[j])) {
        break;
      }
      uniqueChars.add(str[j]);
      maxLength = Math.max(maxLength, uniqueChars.size);
    }
  }
  return maxLength;
}
// Input
let str01 = "abcabcbb";
// calling function
let SSTresult: string = longestSubstring1(str01);
console.log("Longest substring length:", SSTresult);

/* 

Longest substring length: 3
*/
