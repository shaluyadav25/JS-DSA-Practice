// Count Even and Odd Numbers
let arr = [10, 15, 20, 25, 30, 35];
let even=0
let odd=0
for(let num of arr){
    if(num%2===0){
        even++
    }else{
        odd++
    }
}
console.log("Even:",even);
console.log("Odd:",odd);