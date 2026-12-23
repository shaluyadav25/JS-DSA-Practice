//Q. Find Duplicate Elements
let arr = [1, 2, 3, 2, 4,5,1];
let dublicate=[]
for (let i = 0; i < arr.length; i++) {
    for(let j=i+1;j<arr.length;j++){
        if(arr[i]===arr[j]){
            dublicate.push(arr[i])
        }
    }
    
}
console.log(dublicate);