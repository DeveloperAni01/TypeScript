type Person = {
    name: String,
    age?:number
}

type Student = {
    rollNo: number,

}


type StudentandPerson = Person & Student;

const StudentandPerson = {
    name: "Ani",
    rollNo:1

}

console.log(StudentandPerson);


//union

const password: number | string = "1234"

console.log(password);

//literals

let isStudent: true = true

// isStudent = false

console.log(
    isStudent
);

//tuples
let myVar: [string, number] = ["ani", 23]

let [st, nd] = myVar

console.log(st);

//enum

enum gender {
    male,female,others
}

console.log(gender[1]);
