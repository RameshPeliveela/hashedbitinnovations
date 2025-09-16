// Write a function that takes an array as an argument, adds a new element to the end of the array using push(), and then removes the last element using pop(). Return the modified array.

const arr = [9,8,7,5,4];

function sample(arr, ele){
    arr.pop();
    arr.push(ele);
    return arr;
}

sample(arr,10)
console.log(arr)