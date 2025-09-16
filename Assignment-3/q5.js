// Q5) Write a function to replace wrong word with correct word in any sentance.
// Like this - correctfn(string, wrong, correct)
// Use string.replace in function

let str = "Hi, ym is ramesh and ym class is 10 and ym is ym";
function correctfn(str, wrong,correct){
    let crtStr = str.replaceAll(wrong,correct)
    console.log(crtStr)
}
correctfn(str,"ym","my")