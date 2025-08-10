"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    id;
    title;
    author;
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    getId() {
        return this.id;
    }
    getTitle() {
        return this.title;
    }
    getAuthor() {
        return this.author;
    }
    setTitle(title) {
        this.title = title;
    }
    setAuthor(author) {
        this.author = author;
    }
}
class Library {
    books = [];
    addBook(book) {
        this.books.push(book);
    }
    viewBooks() {
        console.log("Danh sách sách trong thư viện:");
        for (let book of this.books) {
            console.log(`- ID: ${book.getId()}, ${book.getTitle()} (Tác giả: ${book.getAuthor()})`);
        }
    }
    editBook(id, newTitle, newAuthor) {
        for (let book of this.books) {
            if (book.getId() === id) {
                book.setTitle(newTitle);
                book.setAuthor(newAuthor);
                console.log(`Sách ID ${id} đã được cập nhật.`);
                return;
            }
        }
        console.log(`Không tìm thấy sách với ID ${id}.`);
    }
}
let book1 = new Book(1, "Naruto", "kisimoto");
let book2 = new Book(2, "one piece", "oda");
let book3 = new Book(3, "conan", "jjj");
let book4 = new Book(4, "Harry Potter", "J.K. Rowling");
let book5 = new Book(5, "jjk", "iii");
let library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);
library.viewBooks();
console.log("\n--- Tiến hành sửa thông tin sách ID 3 ---");
library.editBook(3, "Những Tấm Lòng Vĩ Đại", "E. De Amicis");
console.log("\n--- Danh sách sau khi cập nhật ---");
library.viewBooks();
//# sourceMappingURL=b7.js.map