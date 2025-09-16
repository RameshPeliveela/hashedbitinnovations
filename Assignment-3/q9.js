// Write a function to count the number of words in a paragraph.

const str = "hi, my name is ramesh"
function countWords(str){
    return str.split(" ").length;
}

console.log(countWords(str))