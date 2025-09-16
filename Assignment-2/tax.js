const btnEle = document.querySelector('.calTax');

btnEle.addEventListener('click', ()=>{
    const userSalary = Number(document.getElementById('salary').value);
    let res = findTax(userSalary);
    let resEle = document.querySelector('.result');
    resEle.innerHTML = `<h3> Tax: ${res} </h3>`
}) 

function findTax(salary){
    
    if(salary <= 500000){
        return 0;
    }
    else if(salary>500000 && salary<=1000000){
        return salary*10/100;
    }
    else if(salary>1000000 && salary<=1500000){
        return salary*20/100;
    }
    else{
        return salary*30/100;
    }
}
