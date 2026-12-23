// Q3. Find the Longest Word in a Sentence
let str = "I am learning JavaScript for developer interviews";
let Longest_word=""
let words=str.split(" ")
for(let word of words){
    if(word.length>Longest_word.length){
        Longest_word=word
    }
}
console.log(Longest_word);