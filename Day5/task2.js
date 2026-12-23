let str1 = "listen";
let str2 = "silent";
let sort1=str1.split("").sort().join()
let sort2=str2.split("").sort().join()
if(sort1===sort2){
    console.log("Anagram");
}else{
    console.log("Not Anagram");
}