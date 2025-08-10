class Employee {
    public name: string;
    protected company: string;
    private phone: number;
    constructor(name:string,company:string,phone:number){
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfo():void{
        console.log(`Name: ${this.name}, company: ${this.company}, Phone: ${this.phone}`);
    }
}
const em= new Employee("q","wwew",1233)
em.printInfo()