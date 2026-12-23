// let str = "madam";
// let rev = "";
// for (let ch of str) {
//   rev = ch + rev;
// }
// if (rev === str) {
//   console.log("Palindrome");
// } else {
//   console.log("not Palindrome");
// }

//If take any string 
function Palindrome(str){
    let rev=""
    for(let ch of str){
        rev=ch+rev
    }
    if(rev===str){
        return true
    }
    else{
        return false
    }
}
console.log(Palindrome("hello"))