//Q4. Find Smallest Number
let arr = [45, 12, 67, 8, 30];
let Smallest=arr[0]
for(let i=0;i<arr.length;i++){
    if(arr[i]<Smallest){
        Smallest=arr[i]
    }
}
console.log(Smallest);
