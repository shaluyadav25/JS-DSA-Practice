let sentence="python is fun python is easy to understand"
word=sentence.split(" ")
let frequency={}
for(let words of word){
    if(frequency[words]){
        frequency[words]++ 
    }else{
        frequency[words]=1
    }
}
console.log(frequency);