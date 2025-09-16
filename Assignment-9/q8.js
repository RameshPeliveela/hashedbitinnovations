// Write a function that takes two objects as arguments and merges them into one object using Object.assign(). Return the new object.


const obj1 = {
    p1:'v1',
    p2:'v2'
}

const obj2 = {
    p3:'v3',
    p4:'v4'
}
function merger(obj1,obj2){
    const obj = Object.assign(obj1,obj2);
    console.log(obj)
}
merger(obj1,obj2)
console.log(obj1)

