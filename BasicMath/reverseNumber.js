/* 
Reverseing an integer
*/

function reversedInteger(a){
    if(String(a).length === 1) return a;
    a = Math.abs(a);
    let reverseNumber = 0;
    while(a > 0){
        let lastDigit = a % 10;
        reverseNumber = (reverseNumber * 10) + lastDigit;
        a = Math.floor(a/10)
    }
    return reverseNumber
}

console.log(reversedInteger(32/2))