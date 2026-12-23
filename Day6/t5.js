//count digit\

let nums=1234567
let count=0
while(nums>0){
    nums=Math.floor(nums/10)
    count++
}
console.log(count);