// Q8) Write a function to find repeated sum of digits until there is only a single digit in the number.
// Example - 456 - 4+5+6 = 15 - 1+5 = 6.


let num = 456;
let temp = num;
sum = 0;
while(temp>0){
    let r = temp%10;
    sum = sum+r;
    temp = Math.floor(temp/10);
}

console.log(sum)