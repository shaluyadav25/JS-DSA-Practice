//Second largest number
let arr = [15, 45, 25, 90, 70];
let largest=-Infinity
let SecondLargest=-Infinity
for(let i=0;i<arr.length;i++){
    if(arr[i]>largest){
        SecondLargest=largest
        largest=arr[i]
    }else if(arr[i]>SecondLargest && arr[i]!==largest){
        SecondLargest=arr[i]
    }
}
console.log(SecondLargest);