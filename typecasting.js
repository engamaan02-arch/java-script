// explisit 
a = 10
b = String(a) // "10"
c = "20"
d = Number(c) //20
// implisit
// if we use + in a +c then number automatically change into string
// if we use - in a - c then string automatically change into number
console.log(a+c) // 1020
console.log(a-c)//10
//explicit
v = "10"
h = Number(v)
console.log(d-h)//10