function calculator(num1, num2, expression){
    switch(expression){
        case 'add':
            return num1+num2
            break;
        case 'sub':
            return num1-num2;
            break;
        case 'mul':
            return num1*num2;
            break;
        case 'divi':
            return num1/num2;
            break;
        default:
            console.log("No operation")
    }
}

const addEle = document.querySelector('.add')
const subEle = document.querySelector('.sub')
const mulEle = document.querySelector('.mul')
const diviEle = document.querySelector('.divi')

addEle.addEventListener('click', (e)=>{
    const num1 = Number(document.getElementById('num1').value);
    const num2 = Number(document.getElementById('num2').value);
    const res = calculator(num1,num2,'add')
    const resultEle = document.querySelector('.result');
    resultEle.innerHTML = `<h3>Result: ${res} </h3>`
})

subEle.addEventListener('click', (e)=>{
    const num1 = Number(document.getElementById('num1').value);
    const num2 = Number(document.getElementById('num2').value);
    const res = calculator(num1,num2,'sub')
    const resultEle = document.querySelector('.result');
    resultEle.innerHTML = `<h3>Result: ${res} </h3>`
})

mulEle.addEventListener('click', (e)=>{
    const num1 = Number(document.getElementById('num1').value);
    const num2 = Number(document.getElementById('num2').value);
    const res = calculator(num1,num2,'mul')
    const resultEle = document.querySelector('.result');
    resultEle.innerHTML = `<h3>Result: ${res} </h3>`
})

diviEle.addEventListener('click', (e)=>{
    const num1 = Number(document.getElementById('num1').value);
    const num2 = Number(document.getElementById('num2').value);
    const res = calculator(num1,num2,'divi')
    const resultEle = document.querySelector('.result');
    resultEle.innerHTML = `<h3>Result: ${res} </h3>`
})
