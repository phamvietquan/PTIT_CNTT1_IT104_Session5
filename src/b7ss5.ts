class Book1 {
  private id: number
  private title: string;
  private author: string;
  constructor(id: number ,title: string, author: string) {
    this.title = title;
    this.author = author;
    this.id = id;
  }
  getId():number{
    return this.id;
  }
  getInfo(): string {
    return `${this.title}- ${this.author}`;
  }
  setInfo(title:string, author:string):void{
    this.title = title;
    this.author = author;
  }
  getTitle(){
    return this.title;
  }
}
class Libray1 {
  private books: Book1[] = [];
  addBook(book: Book1): void {
    this.books.push(book);
  }
  displayBook(): void {
    this.books.forEach((book) => {
      console.log(`${book.getInfo()}`);
    });
  }
  update(id: number, newTitle: string, newAuthor: string): void {
    const book = this.books.find((b) => b.getId() === id);
    if (book) {
      book.setInfo(newTitle, newAuthor);
      console.log(`Sách có ID ${id} đã được cập nhật.`);
    } else {
      console.log(` Không tìm thấy sách có ID ${id}`);
    }
  }
  // bai 8
  searchBooksByTitle(keyword: string): void {
    const results = this.books.filter((book) => book.getTitle().toLowerCase().includes(keyword.toLowerCase()));

    if (results.length > 0) {
      console.log(` Kết quả tìm kiếm cho từ khóa "${keyword}":`);
      results.forEach((book) => console.log(book.getInfo()));
    } else {
      console.log(` Không tìm thấy sách nào chứa từ "${keyword}"`);
    }
  }
}
const book11 = new Book1(1,"The Great Gatsby", "F. Scott Fitzgerald");
const book22 = new Book1(2,"1984", "George Orwell");
const book33 = new Book1(3,"To Kill a Mockingbird", "Harper Lee");
const book44 = new Book1(4,"Pride and Prejudice", "Jane Austen");
const book55 = new Book1(5,"Moby Dick", "Herman Melville");
const myLibrary1 = new Libray1();
myLibrary1.addBook(book11);
myLibrary1.addBook(book22);
myLibrary1.addBook(book33);
myLibrary1.addBook(book44);
myLibrary1.addBook(book55);
myLibrary1.displayBook();
myLibrary1.update(3, "To Kill a Mockingbird - Updated", "Harper Lee (Updated)");
myLibrary1.displayBook()
myLibrary1.searchBooksByTitle("the")