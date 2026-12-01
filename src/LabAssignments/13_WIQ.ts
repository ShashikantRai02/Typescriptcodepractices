// Write a program to reverse a given number using a while loop.
function reverseNumber(num: number): number {
  let reversedNumber: number = 0;
  while (num > 0) {
    let digit: number = num % 10;
    reversedNumber = reversedNumber * 10 + digit;
    num = Math.floor(num / 10);
  }
  return reversedNumber;
}
let numberToReverse: number = 12345;
let reversenumberresult = reverseNumber(numberToReverse);
console.log("Reversed Number:", reversenumberresult);
/* 

Reversed Number: 54321
*/
/* 
Simple explanation
For 12345:

1. Get last digit
let digit = num % 10;

👉 12345 % 10 = 5

2. Put it in reversed number
reversedNumber = reversedNumber * 10 + digit;

👉 We get 5.

3. Remove last digit
num = Math.floor(num / 10);

👉 12345 becomes 1234.

Then repeat:
12345 → 5
1234  → 54
123   → 543
12    → 5432
1     → 54321

⭐ Remember
Get last digit → Add it → Remove last digit → Repeat

Answer:
12345 → 54321 ✅
*/