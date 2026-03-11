function createOptimisedVersion(fn){
    const cache = {

    }

    return function(...args){
        const key = JSON.stringify(args)
        if(cache[key]){
            return cache[key]
        }

        const result = fn(...args)
        cache[key] = result
        return result
    }
}

function add(a, b){
  
    const result = a+b 
    return result
}

function square(n){
    return n*n
}

const optimisedAdd = createOptimisedVersion(add) 

const optimisedSquare = createOptimisedVersion(square)



console.time("startCode")
optimisedSquare(122555555555555555)
console.timeEnd("startCode")

console.time("startCode")
optimisedSquare(122555555555555555)
console.timeEnd("startCode")

console.time("startCode")
optimisedSquare(122555555555555555)
console.timeEnd("startCode")


console.time("startCode")
optimisedSquare(122555555555555555)
console.timeEnd("startCode")

console.time("startCode")
optimisedSquare(122555555555555555)
console.timeEnd("startCode")

// ye optimisedAdd ne kya kiya ki add function ko tiffin provide 
// kar diya bass 

/*

$ node solution.js
startCode: 0.129ms
startCode: 0.036ms
startCode: 0.049ms
startCode: 0.02ms
startCode: 0.055ms

*/