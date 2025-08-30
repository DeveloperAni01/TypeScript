interface user {
    id: number;
    name: string;
    email: string;
    gender?: "male" | "female" ;
}


function getUser(obj: user) {
    return { id: obj.id, name: obj.name, email: obj.email };
}

getUser({ id: 1, name: "John Doe", email: "john.doe@example.com", gender: "male" });