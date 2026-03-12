import { Book } from '../models/book.model';
import { Injectable } from '@angular/core';
@Injectable({ providedIn: 'root' })
// Mock version. Replace with HttpClient for real API calls.
export class BookService {
  private books: Book[] = [
    { id: 1, title: 'Book 1', year: 2020, genre: 'Fiction', authorId: 1 }
  ];
  getBooks(): Book[] { return this.books; }
  addBook(book: Book) {
    book.id = Date.now();
    this.books.push({ ...book });
  }
  updateBook(book: Book) {
    const i = this.books.findIndex(b => b.id === book.id);
    if (i > -1) this.books[i] = { ...book };
  }
  deleteBook(id: number) {
    this.books = this.books.filter(b => b.id !== id);
  }
}