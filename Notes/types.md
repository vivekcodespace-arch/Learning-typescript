# Types 

### Intersection in the types (&)

```typescript
type Employee = {
    name: string;
    startDate: string;
};

type Manager = {
    name: string,
    department: string,
};

type teamLead = Employee & Manager;
// type teamLead2 = Emplyee

let e : Employee = {
    name: 'vivek',
    startDate: '01-02-2004',
}

let m: Manager = {
    name: "sharma",
    department: "Electricity",
}

let t: teamLead = {
    name: 'Mukesh',
    startDate: '04-06-2004',
    department : 'Electricity',
}

```

## Union in types (|)

Select either one of them or both of them.. you can't select only one from them 
``` typescript
type Employee = {
    name: string;
    startDate: string;
};

type Manager = {
    name: string,
    department: string,
};

type teamLead = Employee & Manager;
type teamlead2 = Employee | Manager;

let x : teamlead2 = {
    startDate: "01-04-2024",
    name: "sharma"
}

let x : teamlead2 = {
    startDate: "01-04-2024",  // This is not acceptable you need to define either department or startDate
}


let t: teamLead = {
    name: 'Mukesh',
    startDate: '04-06-2004',
    department : 'Electricity',
}
```

> **NOTE** Difference betwee types and interface .  
Interfaces can be implemented in the clasee but types can 't be implemented in the class .. Types have different features such as intersection and union.. which we have discussed above.