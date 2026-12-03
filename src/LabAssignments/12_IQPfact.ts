// Write a program to calculate the factorial of a given number using a while loop.
function factorialofNumber(num: number): number {
  let factorial: number = 1;
  let j: number = num;
  while (j > 1) {
    factorial = factorial * j;
    j = j - 1;
  }
  return factorial;
}
let num: number = 5;
let factresult = factorialofNumber(num);
console.log("Factorial of number:", factresult);
/* 
Factorial of number: 120
*/
/* 
Line by line
1. Function
function factorialOfNumber(num: number): number
👉 Creates a function that takes a number and returns a number.

2. Start answer
let factorial = 1;
👉 Start with 1 because we are multiplying.

3. Start counter
let j = num;
👉 If num = 5, then j = 5.

4. While loop
while (j > 1)
👉 Keep working while j is greater than 1.

5. Multiply
factorial = factorial * j;
👉 1 × 5 × 4 × 3 × 2 = 120

6. Decrease
j = j - 1;
👉 Move backward: 5 → 4 → 3 → 2 → 1.

7. Return
return factorial;
👉 Give back the final answer 120.

8. Call function
let result = factorialOfNumber(num);
👉 Run the function with 5.
⭐ Remember
Start → Multiply → Decrease → Return

5 × 4 × 3 × 2 × 1 = 120 ✅
*/
