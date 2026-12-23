// Q. Move All Zeros to the End
let arr = [0, 1, 0, 3, 12];
let new_array=[]
let zeros=[]
for(let num of arr){
    if(num!==0){
        new_array.push(num)
    }else{
        zeros.push(num)
    }
}
let res=[...new_array,...zeros]
console.log(res);