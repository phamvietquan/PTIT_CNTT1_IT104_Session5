class Vehicle1{
    public name: string;
    protected year: number;
    private company: string;
    private readonly Id: number;
    constructor(id: number,name: string, year: number,company: string){
        this.Id = id;
        this.name = name;
        this. year = year;
        this.company = company;
    }
    public printfInfo(): void{
        console.log(`ID: ${this.Id}`);
        console.log(`Name: ${this.name}`);
        console.log(`Year: ${this.year}`);
        console.log(`Company: ${this.company}`);
    }
}
const myVehicle = new Vehicle1(1,"hihi", 2024, "hahah")
myVehicle.printfInfo()