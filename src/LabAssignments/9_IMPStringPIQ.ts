// Remove Duplicates from Sorted Array
function removeDuplicates(arr: number[]): number[] {
  let result: number[] = [];
  for (let i = 0; i < arr.length; i++) {
    if (i === 0 || arr[i] !== arr[i - 1]) {
      result.push(arr[i]);
    }
  }
  return result;
}
// input array
let numbers: number[] = [1, 1, 1, 2, 2, 2, 3, 3, 4, 4, 5];
//  calling function
let output = removeDuplicates(numbers);
console.log("Original Array:", numbers);
console.log("Array after removing duplicates:", output);
