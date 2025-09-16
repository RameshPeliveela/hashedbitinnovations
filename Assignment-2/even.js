const evenEle = document.querySelector('.even');
let text = '';

for(let i=1; i<=100; i++){
    if(i%2 == 0){
        text = text+'\n'+i;
         
    }
}

evenEle.innerText = text;
