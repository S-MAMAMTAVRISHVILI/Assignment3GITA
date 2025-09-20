function calculateArithmeticMean(arr) {
    if(arr.length == 0) return 0 //to avoid dividing on zero
    let sum = 0
    for(let i = 0; i < arr.length; i++) {
        sum += arr[i]
    }
    return sum / arr.length
}

//few checks
console.log(calculateArithmeticMean([1, 2, 3, 4, 5]))
console.log(calculateArithmeticMean([5]))
console.log(calculateArithmeticMean([]))