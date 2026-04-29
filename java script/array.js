let arr = [1, 2, 3, 4, 5]
console.log(arr)
console.log(arr[2])

arr[0] = 56
console.log(arr)

console.log(arr.join(" or "))

arr.pop()
console.log(arr)

console.log(arr.shift())
console.log(arr)

arr.unshift("hello")
console.log(arr)

let a1 = [1,2,3,4,5,6]
let a2 = [4,5,6]
let a3 = [7,8,9]

console.log(a1.concat(a2))

// console.log(a1)

a1.splice(1, 2)
console.log(a1)

a1.splice(1, 2, 22, 44,55)
console.log(a1)

