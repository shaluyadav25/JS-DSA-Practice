//Q2. Find Even Numbers
let arr = [10, 15, 20, 25, 30, 35];
let even=[]
for(let num of arr){
    if (num%2===0){
        even.push(num)
    }
}
console.log(even);