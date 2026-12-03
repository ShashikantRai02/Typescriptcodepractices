// Write a program to check if a given number is a prime number using a while loop.
function checkPrime(primeNumber: number): boolean {
  let isPrime: boolean = true;
  let k: number = 2;
  while (k * k <= primeNumber) {
    if (primeNumber % k === 0) {
      isPrime = false;
      break;
    }
    k = k + 1;
  }
  return isPrime;
}
// calling the function
let pnumber: number = 7;
let primeresult = checkPrime(pnumber);
console.log(
  pnumber,
  "is",
  primeresult ? "a prime number" : "not a prime number",
);
/* 

7 is a prime number
*/
