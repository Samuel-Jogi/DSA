/* 
Palindrome  problem
*/

function palindromeProblem(a){
    if(String(a).length === 1) return "It's palindrome number"
    a = Math.abs(a);
    let b = a;
    let reverseNumber = 0;
    while(a > 0){
       let lastDigit = a % 10;
        reverseNumber = (reverseNumber* 10) + lastDigit
        a = Math.floor(a/10)
    }
    if(reverseNumber === b){
        return "Its a palindrome "
    }else return "No its not palindrome"
}

console.log(palindromeProblem(-121))