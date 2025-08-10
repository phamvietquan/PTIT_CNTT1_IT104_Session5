class Student {
    id: number;
    age: number;
    email:string;
    constructor(id:number,age:number,email:string){
        this.id = id;
        this.age = age;
        this.email = email;
    }
}
let arr : Student[] =[]
arr.push(new Student(1,19,"Quan@gmail.com"));
for(let student of arr){
    console.log(`Id: ${student.id}, Tuoi: ${student.age}, Email: ${student.email}`);
}