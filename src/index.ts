interface User{
    name: string,
    age: number
}

function sumOfAge( x: User , y: User) {
    return x.age + y.age
}

console.log(sumOfAge({name: "john",age: 34},{name: "cena",age: 34}));