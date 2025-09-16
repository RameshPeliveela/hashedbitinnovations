// Write a function that filters out all even numbers from an array of numbers using the filter() method. Return the new array of odd numbers

const numbers = [1,2,3,4,5,6,7,8,9,1,10];
const res = numbers.filter((num) => num%2 === 0)
console.log(res)