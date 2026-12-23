// Q2. Find Two Numbers Whose Sum Is Equal to Target
let arr = [2, 7, 11, 15, 3, 6];
let target = 9;
for(let i=0 ;i<arr.length;i++){
    for(j=i+1;i<arr.length;j++){
        if(arr[i]+arr[j]===target){
            console.log([arr[i],arr[j]]);
        }
    }
}
