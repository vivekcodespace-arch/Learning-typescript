# Interface 

Consider this object:
```typescript
let user = {
    firstName : "vivek",
    lastName : "sharma",
    age: 21,
    address : {
        city:"patna",
        pincode: 122345,
        state : "Bihar"
    }
}
```
Now consider that i have to pass it inside a function



```typescript
function getUserDetail(userData:  `Unknown`){
    console.log(userData)
}
```

What will be the userData type??
We need to define  
we can define like this too :

```typescript

function getUserDetails(data : {
    firstName: string;
    lastName: string;
    age: number;
    address: {
        city: string;
        pincode: number;
        state: string;
    } 
    }){
        
    console.log(data)
}
```

But wait is it good ??
***No***

So Now **Interface** is introduced

> **NOTE:** Generally interfaces start with a capital letter.

### How to make a field in interface optional

```typescript
interface User {
    name: string,
    age: number,
    address:{
        city: string,
        pincode : number,
    } 
}
```
Now if you used this interface it is compulosory to follow this interface or you have to define all of these fileds.. but if a user is not willing to give address in that case you have to make that field optional so in order to achive that you can ues `?` this operator in whichever field you want to make optional

> **Usage**
```typescript
interface User {
    name: string,
    age?: number,
    address:{
        city: string,
        pincode : number,
    } 
}
```
You can also make optional object's filed which is another User object just use `?` this operator before `:`


## Nested interface
```typescript
interface Address {
    city: string,
    pincode : string,
    state : string
}

interface User{
    name: string,
    age : number,
    address: Address
}
interface Office{
    name: string,
    age : number,
    address : Address
}
```

You can also put  a function inside an interface

```typescript
interface Greet{
    name : string,
    greet(): void
}

let g: Greet = {
    name: "vivek",
    greet (){
        console.log(g.name)
    }
}

g.greet()
```

## Implementation of the interface in the class

```typescript
interface User{
    name: string,
    age: number
}

class Employee implements User{
    name: string;
    age: number;
    address: string  //you can also add in here data 
    constructor(){
        this.name = "vivek"
        this.age = 34;
    }
    fdisplay():void {
        console.log(this.name+this.age,);
    }
}

let emp1 = new Employee()
emp1.fdisplay()

```