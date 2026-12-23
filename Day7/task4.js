let sen="python is python programming language python is easy to use"
let words=sen.split(" ")
let frequency={}
for(let word of words){
    if(frequency[word]){
        frequency[word]++
    }else{
        frequency[word]=1
    }
}
console.log(frequency);