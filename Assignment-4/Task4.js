const txtcontr = document.querySelector('#text-container');
const colorbox = document.querySelector('#colorbox');
const colorchangebtn = document.querySelector('#colorchange');

colorchangebtn.addEventListener('click',()=>{
    const color = (colorbox.value).toLowerCase();
    txtcontr.style.color = color;
})

const fontsize = document.querySelector('#fontsize');
fontsize.addEventListener('change',()=>{
    const fntszVal = Number(fontsize.value);
    txtcontr.style.fontSize = `${fntszVal}px`;
     
})

const italicbtn = document.querySelector('#italic');
const underlinebtn = document.querySelector('#underline');
const boldbtn = document.querySelector('#bold');

italicbtn.addEventListener('click',()=>{
    if(txtcontr.style.fontStyle === 'italic'){
        txtcontr.style.fontStyle = 'normal'
        italicbtn.textContent = 'italics'
    }
    else{
        
        txtcontr.style.fontStyle = 'italic';
        italicbtn.textContent = 'Normal';
    }
    
})

underlinebtn.addEventListener('click',()=>{
    if(txtcontr.style.textDecoration){
        txtcontr.style.textDecoration = '';
        underlinebtn.textContent = 'undeline';
    }else{
        
        txtcontr.style.textDecoration = 'underline';
        underlinebtn.textContent = 'Normal';
    }
})

boldbtn.addEventListener('click',()=>{
    console.log(txtcontr.style.fontWeight)
    if(txtcontr.style.fontWeight){
        txtcontr.style.fontWeight = '';
        boldbtn.textContent = 'bold';
    }
    else{
        txtcontr.style.fontWeight = 'bold';
        boldbtn.textContent = 'normal';
    }
})

fntfmlyEle = document.querySelector('#list');
fntfmlyEle.addEventListener('change',()=>{
    txtcontr.style.fontFamily = fntfmlyEle.value;
})

const getstyleEle = document.querySelector('#css-props');
const cssbtn = document.querySelector('#getstyle');
cssbtn.addEventListener('click',()=>{
    getstyleEle.textContent = `
    font-size: ${txtcontr.style.fontSize}, 
    font-family: ${txtcontr.style.fontFamily}, 
    color: ${window.getComputedStyle(txtcontr).color}, 
    text-decoration: ${txtcontr.style.textDecoration}, 
    font-style: ${txtcontr.style.fontStyle}, 
    font-weight: ${txtcontr.style.fontWeight}, 
    line-height: normal, 
    text-align: left, 
    letter-spacing: normal, 
    word-spacing: normal;`
})