// Q1. Find the Missing Number
let arr = [1, 2, 3, 5, 6, 7];
let new_array=[]
for(let i=1; i<=7;i++){
    if(!arr.includes(i)){
       new_array.push(i)
    }else{
        new_array.push(i)
    }
}
console.log(new_array);