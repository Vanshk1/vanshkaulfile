let a =[1,3,98,45,88]
// for (let index = 0; index < a.length; index++) {
//     const element = a[index];
//     console.log(element)
// }

 a.forEach((value, index, arr)=>{
     console.log(value, index, arr)

 })

// for (const element of a) {
//     console.log(element)
// }

let newA = a.map((e)=>{
    return e**2
})

console.log(newA)

const GreaterThanSeven = (e) =>{
    if(e>7){
        return true
    }
    return false
}

console.log(a.filter(GreaterThanSeven))
