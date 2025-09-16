const n1 = 6;
const n2 = 34;
temp1 = n1;
temp2 = n2;
sum = 0;

while(temp1>0 || temp2>0){
    let r1 = temp1%10;
    let r2 = temp2%10;
    sum = sum+r1*r2;
    temp1=Math.floor(temp1/10);
    temp2=Math.floor(temp2/10);
}

console.log(sum)