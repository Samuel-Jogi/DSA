function countingNumbers(a){
    let counter = 0;
    let digits = []
    while(a > 0){
        let lastDigit = a % 10 // 15465332 % 10 = 2
        digits.push(lastDigit); // [2]
        counter++ // counter 1
        a = parseInt(a/10) // 1546533
    }
    return counter
}

console.log(countingNumbers(15465332))
