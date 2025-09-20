function uniquesInFirstArray(arr1, arr2) {
    let arr3 = []
    for(let i = 0; i < arr1.length; i++) {
        let found = false
        for(let j = 0; j < arr2.length; j++) {
            if(arr1[i] === arr2[j]) {
                found = true
                break
            }
        }
        if(!found) arr3.push(arr1[i])
    }
    return arr3
}

//few checks
console.log(uniquesInFirstArray([1, 2, 3], [1, 2]))
console.log(uniquesInFirstArray([1, 2], [1, 2]))
console.log(uniquesInFirstArray([1, 2, 3], [20]))