// Write a program to check if a given number is a prime number using a while loop.
function checkPrimeNumber(num: number): boolean {
  let isPrime = true;
  let k = 2;
  while (k * k <= num) {
    if (num % k === 0) {
      isPrime = false;
      break;
    }
    k = k + 1;
  }
  return isPrime;
}
let PrimeNumber = 8;
let primeresult = checkPrimeNumber(PrimeNumber);
console.log(
  PrimeNumber,
  "is",
  primeresult ? "a prime number" : "not a prime number",
);
/* 
7 is a prime number
*/
/* 

Create a function
function checkPrime(num: number): boolean
👉 Give the function a number.
👉 It gives back true or false.
2. Assume it is prime
let isPrime = true;
👉 We first say: "Yes, it is prime."
3. Start checking from 2
let k = 2;
👉 We don't check 1 because every number can be divided by 1.
4. Keep checking
while (k * k <= num)
👉 Keep checking possible divisors.
5. Check if it divides exactly
if (num % k === 0)
👉 % gives the remainder.

For example:
29 % 2 = 1
Not zero → keep checking.

If we get:
number % k = 0
👉 The number divides exactly, so it is NOT prime.
6. Move to the next number
k = k + 1;
👉 2 → 3 → 4 → 5...
7. Give the answer
return isPrime;
👉 true = Prime
👉 false = Not Prime
⭐ Easy to remember
Check → Divide → Remainder 0? → Not Prime

For 29:
29 cannot be divided exactly by 2, 3, 4, or 5
So:

29 is a prime number ✅
*/
