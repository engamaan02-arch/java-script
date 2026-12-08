// let student =("amaan " , "areeeb" , "manya")
let student1 =["amaan " ,"manya" , "areeb"  ]
// console.log(student)
console.log(student1)
console.log(student1[0])
student1[3] = "shashi"
console.log(student1)
console.log(student1.length)
student1.push("shaumya") // add element at the last
student1.pop() // remove element from last
student1.shift() // remove element from begninng
student1.unshift("amaan")// add element at the begnninig
let result = (student1.includes("manya"))
let index = (student1.indexOf("areeb"))
console.log(result)
console.log(index)



let numbers = [1 , 2, 3, 4];
let square = numbers.map(function(num){
    return num*num
})
console.log(square)
let squareroot = numbers.map(function(num){
   return Math.sqrt(num)
})
console.log(squareroot)