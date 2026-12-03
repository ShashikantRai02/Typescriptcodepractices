// simple TypeScript program using a function to count how many times each word appears in a text.
/* 
Example
Text:

"hello world hello typescript world hello"

Output:

hello = 3
world = 2
typescript = 1

*/
function countwords(text: string) {
  let words = text.split(" ");
  let count: any = {};
  for (let i = 0; i < words.length; i++) {
    let word = words[i];
    if (count[word] === undefined) {
      count[word] = 1;
    } else {
      count[word] = count[word] + 1;
    }
  }
  console.log(count);
}
countwords("hello world hello typescript world hello");
/* 

output---
{ hello: 3, world: 2, typescript: 1 }
*/
/* 

“First, I split the text into individual words using split(" ").
Then I use a loop to check each word.
If the word is seen for the first time, I set its count to 1.
If it already exists, I increase its count by 1.
Finally, I print the count of each word.”
*/
