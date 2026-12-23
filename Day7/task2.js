//Q1. Find the Majority Element
let arr = [2, 2, 1, 2, 3, 2, 2];
let frequency={}
for(let num of arr){
    if(frequency[num]){
        frequency[num]++
    }else{
        frequency[num]=1
    }
}
for(let key in frequency){
        if(frequency[key]>arr.length/2){
            console.log(key);
        }
    }
