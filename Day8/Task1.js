// Find the First Non-Repeating Element
let arr = [4, 5, 1, 2, 0, 4, 1, 5];
let frequency={}
for(let num of arr){
    if(frequency[num]){
        frequency[num]++
    }else{
        frequency[num]=1
    }
}
for(let num of arr){
    if(frequency[num]===1){
        console.log(num);
        break
    }
}