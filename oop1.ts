class Person {
 public name: string
 private age: number
    
    constructor(n: string = "john", a: number = 22) {
        this.name = n;
        this.age = a
    }
}

const p1 = new Person("Ani", 23)

p1.name = "anu"
// p1.age = 22

console.log(p1);
