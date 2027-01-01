//1.map method
// const num = [1, 2, 3, 4, 5, 6];
// const n = num.map((n) => 3 * n);
// console.log(n);

// 2.filter method
// const arr = [21, 23, 34, 45, 56, 32];
// const a = arr.filter((arr) => arr > 30);
// console.log(a);

// 3.reduce method
const bh = [1, 2, 3, 4, 5, 6];
const b = bh.reduce((tot, a) => {
    return tot + a;
}, 0);
console.log(b);