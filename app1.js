"use strict";
//primitives and reference types
Object.defineProperty(exports, "__esModule", { value: true });
// [],{},() ---> references
let arr = [12, "ani"]; //tuple
// enum for user roles
var userRoles;
(function (userRoles) {
    userRoles["ADMIN"] = "admin";
    userRoles["USER"] = "user";
    userRoles["GUEST"] = "guest";
})(userRoles || (userRoles = {}));
console.log(userRoles.ADMIN);
console.log(userRoles.USER);
console.log(userRoles.GUEST);
let b = 12;
console.log(b);
let a; //type any
a = 12;
a = "ani";
a.toUpperCase();
let c;
c = 12;
c = "ani";
// c.toUpperCase();// error
if (typeof c === "string") {
    c.toUpperCase();
}
function abcd() {
    console.log("hii");
}
function add(a, b) {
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
//# sourceMappingURL=app1.js.map