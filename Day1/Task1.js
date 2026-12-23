let str="hello"
let rev=""
for(let ch of str){
    rev=ch+rev
}
console.log(rev)

function reverseString(str){
    let rev=""
    for(let ch of str){
        rev=ch+rev
    }
    return rev
}
    console.log(reverseString("shalu"))

