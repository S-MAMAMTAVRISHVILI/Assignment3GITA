function reverseDigitArray(arg) {
    let num = arg
    let arr = []
    while(num >= 10) {
        arr.push(num % 10)
        num = Math.floor(num / 10)
    }
    arr.push(num % 10)
    return arr
}

//few checks
console.log(reverseDigitArray(35231))
console.log(reverseDigitArray(123))
console.log(reverseDigitArray(10))
console.log(reverseDigitArray(0))