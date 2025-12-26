interface Manager {
    name: string,
    age: number
}
interface Employee {
    name: string,
    desc : string,
}
//This combines the data types of Manager and Employee
type t = Manager & Employee;

let obj : t = {
    name: "vivek",
    age: 5,
    desc:"i'm in the gym"
}

function show(obj : t){
    console.log(obj);
}

show(obj);