let s = "hi";
let s1: s[0] = "H";
console.log(s);
//-------

let arr: string[] = ["one", "TWO", "three"];
let resultw = arr.filter((x) => x === x.toUpperCase());
console.log(resultw);
//-------------
let strrt: string[] = ["hello"];
let result202 = "hello".split("").reverse().join("");
console.log(result202);
// ------

let strft: string[] = ["errorr1", "type"];
let navyw = strft.some((y) => y.includes("error"));
console.log(navyw);
