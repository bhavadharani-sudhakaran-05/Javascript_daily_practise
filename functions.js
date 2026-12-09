//functions - it is a block of code that execute particular block of code , and it calls whenever it needed

//default function
function name() {
    console.log("Hello Amma");
}
name();

//parameterized function
function add(a, b) {
    return a + b;
}
let res = add(10, 30);
console.log(res);

//array function
let arr = (a, b) => {
    return a + b;
} 
let ress = arr(10, 40);
console.log(ress);