/*                                          exercise 1
Write a function that takes a number and returns "Even" if it is even, or "Odd" if it is odd. */
function evenorodd(num){
    return num%2===0 ? 'even' : 'odd'
}
console.log(evenorodd(6))

/*                                          exercise 2
Write a function that takes a word and returns the word reversed. */
function reversew(word){
   let revans=''
   for(i=word.length-1;i>=0;i--){
    revans+=word[i]
   }
   return revans
}
console.log(reversew('abebe'))

/*                                          exercise 3
Write a function that takes an array of numbers and returns the largest number. */
function largest(num){
    let num2=num[0]
    for(i=0;i<=num.length-1;i++){
        if(num[i]>num2){
            num2=num[i]
        }
    }
    return num2
}
console.log(largest([2,3,4,5,7,9]))

/*                                          exercise 4
Write a function that takes a string and returns how many vowels it contains. */
function countVowel(word){
    let num=0
    for(i=0;i<=word.length-1;i++){
        if(word[i]=='a' ||word[i]=='e'||word[i]=='i'||word[i]=='o'||word[i]=='u'){
            num++
        }
    }
    return num
}
console.log(countVowel('bekele'))

/*                                        exercise 5
Write a function that takes a number and prints its multiplication table up to 10. */
function multiplicationtable(num){
    for(i=1;i<=10;i++){
        console.log(`${num} * ${i} = ${num*i}`)
    }
}
multiplicationtable(5)

/*                                        exercise 6
Write a function that takes an array and returns a new array with all duplicate elements removed. */
function removeduplicate(arr){
    let newarr=[]
    for(i=0;i<=arr.length-1;i++){
        if(!newarr.includes(arr[i])){
            newarr.push(arr[i])
        }
    }
    return newarr
}
console.log(removeduplicate([1,2,3,4,5,1,2,3]))

/*                                        exercise 7

Write a function that takes a number and returns the sum of its digits. */
function sumofdigit(num){
    let sum=0
    let numstr=num.toString()
    for(i=0;i<=numstr.length-1;i++){
        sum+=parseInt(numstr[i])
    }
    return sum
}
console.log(sumofdigit(12345))

/*                                        exercise 8
Write a function that takes a string and returns true if it is a palindrome, and false otherwise.*/
function isPalindrome(str) {
    let reversed = '';
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return str === reversed;
}
console.log(isPalindrome('level'));
console.log(isPalindrome('hello'));

/*                                        exercise 9
Write a function that takes a sentence and returns the longest word.*/
function longestWord(sentence) {
    let words = sentence.split(' ');
    let longest = '';
    for (let word of words) {
        if (word.length > longest.length) {
            longest = word;
        }
    }
    return longest;
}
console.log(longestWord('The quick brown fox jumps over the lazy dog'));

/*                                        exercise 10
Write a function that takes a string and returns an object showing how many times each character appears in it.*/
function charCount(str) {
    const count = {};
    for (let char of str) {
        count[char] = (count[char] || 0) + 1;
    }
    return count;
}
console.log(charCount('hello world'));