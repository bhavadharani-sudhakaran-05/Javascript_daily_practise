//Problem 1 - Write a program to check whether a number is positive, negative, or zero.

// let a = -5;
// if (a > 0) {
//     console.log("a is positive");
// } else if (a < 0) {
//     console.log("a is negative");
// } else {
//     console.log("a is zero");
// }

//Problem 2 — Largest of Two Numbers

// let a = 10;
// let b = 20;
// if (a > b) {
//     console.log("a is greater than b");
// } else {
//     console.log("b is greater than a");
// }

//problem 3 - Largest of three numbers

// let a = 10;
// let b = 30;
// let c = 30;
// if (a > b && a > c) {
//     console.log("a is greater");
// } else if (b > a && b > c) {
//     console.log("b is greater");
// } else {
//     console.log("c is greater");
// }

//problem 4 - check num is divisible by 5

// let a = 53;
// if (a % 5 == 0) {
//     console.log("given num is divisible by 5");
// } else {
//     console.log("given num is not divisible by 5");
// }

//problem 5 -  sum of 2 numbers

// let a = 10;
// let b = 20;
// console.log("Sum of 2 numbers : " + (a + b));


//problem 6 - reverse a number
// let a = 1221;
// let temp = 0;
// while (a > 0) {
//     let d = a % 10;
//     temp = temp * 10 + d;
//     a = Math.floor(a / 10);
// }
// console.log("Reverse num " + temp);


//problem 7 - count vowels
// let a = "bhavadharani";
// let count = 0;
// for (let i = 0; i < a.length; i++) {
//     if ((a.charAt(i) == 'a') || (a.charAt(i) == 'e') || (a.charAt(i) == 'i') || (a.charAt(i) == 'o') || (a.charAt(i) == 'e')) {
//         count++;
//     }
// }
// console.log(count);


//problem 8 - prime number
// let num = 72;
// let count = 0;
// for (let i = 1; i <= num; i++) {
//     if (num % i === 0) {
//         count++;
//     }
// }
// if (count === 2) {
//     console.log("Prime");
// } else {
//     console.log("Not Prime");
// }


//problem 8-palindrome
// let num = 1221;
// let a = num;
// let temp = 0;
// while (a > 0) {
//     let d = a % 10;
//     temp = temp * 10 + d;
//     a = Math.floor(a / 10);
// }
// if (num === temp) {
//     console.log("Yes");
// } else {
//     console.log("No");
// }


//problem 9 - occurence of each char in a string

// const str = "Hello world";
// const count = {};
// for (let c of str) {
//     if (count[c]) {
//         count[c]++;
//     } else {
//         count[c] = 1;
//     }
// }
// console.log(count);


//problem 10 - find longest word in a string

// const str = "I am bhavadharani from it depart";
// const words = str.split(" ");
// let a = 0;
// for (let w of words) {
//     let n = w.length;
//     if (n > a) {
//         a = n;
//     }
// }
// console.log(a);



//problme 11 
// const arr = [1, 2, 3, 3, 4, 5, 6, 6];
// const uniquear = [...new Set(arr)];
// console.log(uniquear);


//problem 12
// let str = "bhavadharani";
// let found = false;
// for (let i = 0; i < str.length - 1; i++) {
//     found = false;
//     for (let j = i + 1; j < str.length; j++) {
//         if (str.charAt(i) == str.charAt(j)) {
//             found = true;
//             break;
//         }
//     }
//     if (!found) {
//         console.log(str.charAt(i));
//         return;
//     }
// }




//problem 13 - check 2 strings are anagram

// let s = "listen";
// let sb = "silent";
// let char = s.split("");
// let cha = sb.split("");
// char.sort();
// cha.sort();
// if (char.length != cha.length) {
//     console.log("No");
//     return;
// }
// for (let i = 0; i < char.length; i++) {
//     if (char[i] != cha[i]) {
//         console.log("not");
//         return;
//     }
// }
// console.log("Yes");



//problem 14
// let arr = [1, 2, 3, 4, 5, 6, 7];
// let n = 3;
// let diff = arr.length - n;
// for (let i = diff; i < arr.length; i++) {
//     console.log(arr[i] + " ");
// }
// for (let i = 0; i < diff; i++) {
//     console.log(arr[i] + " ");
// }


//problem 15
// let arr = [1, 2, 3, 5, 6, 7];
// let sum = 0;
// for (let i = 0; i < arr.length; i++) {
//     sum += arr[i];
// }
// let n = arr.length + 1;
// let total = n * (n + 1) / 2;
// let res = total - sum;
// console.log(res);



// //problem 16
// let arr = [1, 2, 3, 4, 5, 6];
// let ar = [23, 34, 5, 4, 52, 67];
// for (let i = 0; i < arr.length; i++) {
//     for (let j = 0; j < ar.length; j++) {
//         if (arr[i] == ar[j]) {
//             console.log(arr[i] + "");
//         }
//     }
// }

// problem 17

// function intToRoman(num) {
//     let values = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
//     let symbols = ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"];
//     let result = "";
//     for (let i = 0; i < values.length; i++) {
//         while (num >= values[i]) {
//             result += symbols[i];
//             num -= values[i];
//         }
//     }
//     return result;
// }
// console.log(intToRoman(3749));



//problem 18
// let arr = [0, 1, 0, 3, 12];

// let result = [];
// let count = 0;

// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] !== 0) {
//         result.push(arr[i]);
//     } else {
//         count++;
//     }
// }

// for (let i = 0; i < count; i++) {
//     result.push(0);
// }

// console.log(result);





//problem 19

let arr = [16, 17, 4, 3, 5, 2];

for (let i = 0; i < arr.length; i++) {
    let isLeader = true;

    for (let j = i + 1; j < arr.length; j++) {
        if (arr[i] <= arr[j]) {
            isLeader = false;
            break;
        }
    }

    if (isLeader) {
        console.log(arr[i]);
    }
}