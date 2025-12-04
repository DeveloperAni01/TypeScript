class MyClass {
    private name : string = "ani"
    constructor(name : string) {
        this.name = name
    }

    
    public get seeName() : string {
        return this.name
    }
    
    
    public set setName(value: string) {
        if (value.length > 0) {
            this.name = value;
        } else {
            throw new Error("invalid!")
        }
        
    }
    
}

const m1 = new MyClass()

// m1.setName = "anu"

const res : string = m1.seeName

console.log(res);
