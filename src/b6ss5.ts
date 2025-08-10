class Book{
    private title: string
    private author: string
    constructor(title: string, author: string){
        this.title = title;
        this.author = author;
    }
    getInfo():string{
        return `${this.title}- ${this.author}`
    }
}
class Libray{
    private books: Book[] = [];
    addBook(book:Book):void{
        this.books.push(book);
    }
    displayBook():void{
        this.books.forEach((book)=>{
            console.log(`${book.getInfo()}`);
        })
    }
}
const book1 = new Book("The Great Gatsby", "F. Scott Fitzgerald");
const book2 = new Book("1984", "George Orwell");
const book3 = new Book("To Kill a Mockingbird", "Harper Lee");
const book4 = new Book("Pride and Prejudice", "Jane Austen");
const book5 = new Book("Moby Dick", "Herman Melville");
const myLibrary = new Libray();
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);
myLibrary.addBook(book4);
myLibrary.addBook(book5);
myLibrary.displayBook()
