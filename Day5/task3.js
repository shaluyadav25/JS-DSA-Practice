// Q3. Find Common Elements
let arr1 = [1, 2, 3, 4, 5];
let arr2 = [3, 4, 5, 6, 7];
let com_arr=[]
for(let a1 of arr1){
    for(let a2 of arr2){
        if(a1===a2){
            com_arr.push(a1)

        }
    }
}
console.log(com_arr);