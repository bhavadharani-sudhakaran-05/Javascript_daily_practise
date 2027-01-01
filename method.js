//1.map method
// const num = [1, 2, 3, 4, 5, 6];
// const n = num.map((n) => 3 * n);
// console.log(n);

// 2.filter method
// const arr = [21, 23, 34, 45, 56, 32];
// const a = arr.filter((arr) => arr > 30);
// console.log(a);

// 3.reduce method
// const bh = [1, 2, 3, 4, 5, 6];
// const b = bh.reduce((tot, a) => {
//     return tot + a;
// }, 0);
// console.log(b);

//4.foreach method
// const arry = [21, 22, 54, 75];
// const fu = arry.forEach((n) => n % 2 == 0 ? console.log(n) : "");

//5.some method
// const arr = [1, 3, 4, 2, 5, 6];
// const s = arr.some((n) => n > 5);
// console.log(s);

//6.every method
// const arr = [1, 2, 3, 34, 32, 78, 4];
// const a = arr.every((bh) => bh < 25);
// console.log(a);


//7.find method
// const fruits = ["Apple", "Mango", "Orange"];
// console.log(fruits.includes("Mango"));


//8.sort method
const abh = [12, 32, 43, 67, 42, 2, 1];
const a = abh.sort((a, b) => (b - a));
console.log(a);