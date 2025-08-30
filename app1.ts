//primitives and reference types

// [],{},() ---> references

let arr: [number, string] = [12, "ani"];//tuple

// enum for user roles
enum userRoles {
    ADMIN = "admin",
    USER = "user",
    GUEST = "guest"
}

console.log(userRoles.ADMIN);
console.log(userRoles.USER);
console.log(userRoles.GUEST);


let b: number = 12;
console.log(b);

let a; //type any
a = 12;
a = "ani"
a.toUpperCase();


let c : unknown;
c = 12;
c = "ani";
// c.toUpperCase();// error

if(typeof c === "string"){
    c.toUpperCase();
}

function abcd() : void {
    console.log("hii");
    
}

function add(a: number, b: number): number {
    return a + b;
}


// function cdef() : never {
//     while (true) {
//        console.log("hii");
//     }
// }

// cdef()
// console.log("hii");

// add(12, 13);