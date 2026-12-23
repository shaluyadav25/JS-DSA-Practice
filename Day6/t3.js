//  – Capitalize First Letter of Each Word 

let str = "hello world javascript";

let words =str.split(" ")
let result=""
for(let word of words){
    result+=word[0].toUpperCase()+word.slice(1)+ " "
}
console.log(result.trim());