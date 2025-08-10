class Vehicle {
    name: string;
    year: number;
    company: string;
    constructor(name:string,year:number,company:string){
        this.name = name;
        this.year = year;
        this.company = company;
    }
    displayInfor():void{
        console.log(`Ten: ${this.name}, Tuoi: ${this.year}, Hang: ${this.company}`);
        
    }
}
const vehicle1 = new Vehicle("ari blade",2018,"Honda");
const vehicle2 = new Vehicle("swsw",2023,"honda");
vehicle1.displayInfor()
vehicle2.displayInfor()
// console.log(`Ten: ${vehicle1.name}, Tuoi: ${vehicle1.year}`);
