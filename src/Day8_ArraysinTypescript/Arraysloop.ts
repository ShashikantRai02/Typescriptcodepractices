//  Iterating over an array using a traditional for loop
let empnames: string[] = ["shyam", "dhyan", "kia", "riya", "jiya"];
console.log("size of an array:", empnames.length); // 5 (how many values stored)
console.log("Employee names...........");
for (
  let i = 0;
  i < empnames.length;
  i++ // i<=empnames.length-1
) {
  console.log(empnames[i]);
}
/* 

size of an array: 5
Employee names...........
shyam
dhyan
kia
riya
jiya
*/
