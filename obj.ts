// const student: { name: string, rollNo: number, marks: Array<number> } = {
//     name: "Ani",
//     rollNo: 9045,
//     marks:[90,92,85,96,95,98,91]
    
// }

//type alias

type Student = {
    name: string,
    readonly rollNo: number,
    age?: number,
    marks:Array<number>
}

const student: Student = {
    name: "Anu",
    rollNo: 9045,
    marks:[90,92,85,96,95,98,91]
    
}


console.log(student);
