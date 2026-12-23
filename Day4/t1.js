let arr=[1,2,2,3,4,4,4,4,5,6]
let frequency={}
for (let num of arr){
    if(frequency[num]){
        frequency[num]++
    }else{
        frequency[num]=1
    }
}
console.log(frequency);