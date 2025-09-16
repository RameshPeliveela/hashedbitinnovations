// Write a function that takes an object with properties width and height and returns the area of a rectangle (width * height).

function area(obj){
    return obj.widht*obj.height;
}

const obj = {
    widht:10,
    height:20
}

console.log(area(obj))