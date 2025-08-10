class Rectangle{
    private width: number;
    private height: number;
    constructor(width: number, height: number){
        this.width = width;
        this.height = height;
    }
    getWidth(){
        return this.width;
    }
    setWidth(width:number):void{
        if(width > 0){
            this.width = width;
        }else{
            console.log("Chieu rong phai lon hon 0");
        }
    }
    getHeight(){
        return this.height;
    }
    setHeight(height:number):void{
        if(height > 0){
            this.height = height;
        }else{
            console.log("chieu dai phai lon hon 0");
        }
    }
    public getArea():number{
        return this.width * this.height;
    }
    public getPerimeter():number{
        return 2 * (this.width + this.height)
    }
}
const rect = new Rectangle(5,7);

console.log(`Chieu rong: ${rect.getWidth()}`);
console.log(`Chieu dai: ${rect.getHeight()}`);
console.log(`dien tich: ${rect.getArea()}`);
console.log(`chu vi: ${rect.getPerimeter()}`);

rect.setWidth(3);
rect.setHeight(6)

console.log(`"Sau khi cap nhap`);
console.log(`Chieu rong: ${rect.getWidth()}`);
console.log(`Chieu dai: ${rect.getHeight()}`);
console.log(`dien tich: ${rect.getArea()}`);
console.log(`chu vi: ${rect.getPerimeter()}`);