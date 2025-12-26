# Function definition in typescript

### Here's a basic TypeScript function:

```
function add(a: datatype, b: datatype: returntype) {
    return a + b;
}
```

```typescript
function add(a: number, b: number): number {
    return a + b;
}
```

#### More examples : fuctions using primitive parameters
This function checks for even number and returns boolean

```typescript
function isEven(a: number) : boolean {
    if(a%2 == 0) {
        return true;
    } else{
        return false;
    }

}
let x = isEven(3)
console.log(x)
```



