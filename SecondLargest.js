function secondLargest(arg) {
    let x = arg[0]
    let y = arg[0]
    for(let i = 1; i < arg.length; i++) {
        if(arg[i] > x) {
            y = x
            x = arg[i]
        } else if(arg[i] > y) {
            y = arg[i]
        }
    }
    return y
}

//few checks
console.log(secondLargest([10, 40, 20, 5, 30]))
console.log(secondLargest([10, 15]))