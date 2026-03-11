
const cache =  {}

function add(a, b){

    const key = `${a}:${b}`

    if(cache[key]){
        return cache[key]
    }

    const result = a+b
    cache[key] = result
    return result
}

function square(n){
    return n*n
}

add(3, 4)

// 10M request --> cpu spike nahi nahi hoga kyki cache layer laga di 
// problem - har function ke liye alag cache banana pdega yaha js kehti ki cache means apna ek tiffin rakho 

