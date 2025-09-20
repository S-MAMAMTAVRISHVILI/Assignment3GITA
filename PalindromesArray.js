function palindromesArray(arg) {
    let res = []
    for(let i = 0; i < arg.length; i++) {
        if(isPalindrome(arg[i])) res.push(arg[i])
    }
    return res
}

function isPalindrome(arg) {
    let y = ""
    for(let i = arg.length - 1; i >= 0; i--) {
        y += arg[i]
    }
    return arg === y
}

//few checks
console.log(palindromesArray(["mom", "car", "level", "dog"]))
console.log(palindromesArray(["ana", "sandro", "gio"]))