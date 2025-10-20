function countingNumbers(a){
    if(a == 0) return 1; // checking if number is zero and returning one 
    /* 
    if number is not equal to zero and it is a negative number then we need to convert it into positive number
    For that we will use Math.abs()
    */
   a = Math.abs(a) // negative to positive
    let counter = 0;
    let digits = []
    while(a > 0){
        let lastDigit = a % 10 // 15465332 % 10 = 2
        digits.push(lastDigit); // [2]
        counter++ // counter 1
        a = Math.floor(a/10) // 1546533
    }
    return counter
}

console.log(countingNumbers(-298))

/* 
corner cases for counting number problem
1. what if the number is zero ? it should return one not zero
2. what if the number is negative number ? 
*/