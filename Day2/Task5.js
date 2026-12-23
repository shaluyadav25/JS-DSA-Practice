// Q5. Largest Number in Array

let arr = [10, 50, 30, 80, 60];
let largest=arr[0]
for (let i = 0; i < arr.length; i++) {
    if(arr[i]>largest){
        largest=arr[i]
    }
}
console.log(largest);
