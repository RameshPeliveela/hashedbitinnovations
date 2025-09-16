// Q2) let str = 'I love my India'
// output expected = 'India my love I'
// Write code for this.

let str = 'I love my india'
const arr = str.split(" ");
let revStr = '';
for(let i=arr.length-1; i>=0; i--){
    revStr = revStr+arr[i]+" ";
}
console.log(revStr)