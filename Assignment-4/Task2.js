// Task Statement is create Div

// Write a JavaScript function createDiv(width, height, text) that creates and adds a new div element inside the #container div with the specified width and height. The div element should have text as its text content.

// Note: Do not modify the HTML code

// Note: width and height which are passed as arguments to the createDiv function do not contain the unit. Make sure to add the unit of "px" to it before setting the values


function createDiv(width, heigh, text){
    const contrEle = document.querySelector('#container');
    const newDiv = document.createElement("div");
    newDiv.textContent = text;
    newDiv.style.width = `${width}px`;
    newDiv.style.height = `${heigh}px`;
    newDiv.style.border = '2px solid black';
    contrEle.appendChild(newDiv);
}

Window.createDiv = createDiv(400, 400, 'My name is Ramesh');
