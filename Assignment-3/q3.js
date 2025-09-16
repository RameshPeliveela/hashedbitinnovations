// Q3) let string = 'INDIA'
// output = 'INDONESIA'
// Use array.splice

let str = "INDIA";
const arr = str.split('');
arr.splice(3,0,'O','N','E','S')

let newStr = '';
for(i=0; i<arr.length; i++){
    newStr = newStr+arr[i];
}

console.log(newStr)