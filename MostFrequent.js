function mostFrequent(arg) {
    let highestFreq = 1
    let mostFrequentNum = arg[0]
    
    for(let i = 1; i < arg.length; i++) {
        if(arg[i] === arg[0]) {
            highestFreq += 1
        }
    }
    for(let i = 1; i < arg.length; i++) {
        let currFreq = 0
        for(let j = 0; j < arg.length; j++) {
            if(arg[j] === arg[i]) currFreq += 1
        }
        if(currFreq > highestFreq) {
            highestFreq = currFreq
            mostFrequentNum = arg[i] 
        }
    }
    return mostFrequentNum
}

//few checks
console.log(mostFrequent([4, 5, 6, 5, 4, 5]))
console.log(mostFrequent([1, 2, 2]))