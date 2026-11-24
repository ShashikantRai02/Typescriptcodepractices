//Longest Substring Without Repeating Characters
function LongestSubstring(str: string): number {
  let maxLength = 0;
  for (let i = 0; i < str.length; i++) {
    let temp = "";
    for (let j = 1; j < str.length; j++) {
      if (temp.includes(str[j])) {
        break;
      }
      temp = temp + str[j];
      if (temp.length > maxLength) {
        maxLength = temp.length;
      }
    }
  }
  return maxLength;
}
console.log(LongestSubstring("abcabcbb"));
