// Take any string with minimum 20 characters. Count number of consonant and vowel in the string

const str = 'AECCdrei';
const vowels = ['A','E','I','O','U','a','e','i','o','u'];
let consonant = 0;
let vowelsCount = 0;
for(i=0; i<str.length; i++){
    if(vowels.includes(str[i])){
        vowelsCount++;
    }
    else{
        consonant++;
    }
}
console.log(consonant)
console.log(vowelsCount)

 