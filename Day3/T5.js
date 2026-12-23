// Count Vowels in a String
let str="JavaScript"
let count=0
for(let ch of str){
    if ("aeiouAEIOU".includes(ch) ){
        count++
    }
}
console.log(count);