// Create an array of numbers and write a function that uses the reduce() method to calculate the sum of all the numbers in the array.

const numbers = [1,2,3,4,5,6,7,8,9];
const sum = numbers.reduce((acc,cur) => acc+cur,0)
console.log(sum)