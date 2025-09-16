function swapTheme() {
//write your code
const divEle = document.querySelector('#app');
const btnEle = document.querySelector('#swap');
if(divEle.className === 'day'){
  divEle.classList.replace('day', 'night');
  btnEle.classList.replace('button_day', 'button_night')
}
else{
  divEle.classList.replace('night', 'day');
  btnEle.classList.replace('button_night', 'button_day')
}
}