//Find the Most Frequent Character
let str = "javascriptdeveloper";
let frequency={}
for(let ch of str){
    if(frequency[ch]){
        frequency[ch]++
    }else {
        frequency[ch]=1
    }
}
let maxCount=0
let maxChar=""
for(let key in frequency){
    if(frequency[key]>maxCount){
        maxCount=frequency[key]
        maxChar=key
    }
}
console.log(maxChar);