//  const input = require("fs").readFileSync(0, "utf8");
//  const s: string = input.split("\n")[0].trim();

function longestSubstring(str: string): number {
  let maxLength: number = 0;

  for (let i: number = 0; i < str.length; i++) {
    let current: string = "";

    for (let j: number = i; j < str.length; j++) {
      if (current.includes(str[j])) {
        break;
      }

      current = current + str[j];

      if (current.length > maxLength) {
        maxLength = current.length;
      }
    }
  }

  return maxLength;
}

console.log(longestSubstring(s));
