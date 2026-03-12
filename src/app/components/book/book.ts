import { Component } from '@angular/core';
import { Book } from '../../models/book.model';
import { Author } from '../../models/author.model';
import { BookService } from '../../services/book.service';
import { AuthorService } from '../../services/author.service';

@Component({
  selector: 'app-book',
  templateUrl: './book.html',
  styleUrls: ['./book.css']
})
export class BookComponent {
  books: Book[] = [];
  authorList: Author[] = [];
  book: Book = this.resetBook();
  editing: boolean = false;

  constructor(private bookService: BookService, private authorService: AuthorService) {
    this.loadBooks();
    this.loadAuthors();
  }

  loadBooks() {
    this.books = this.bookService.getBooks();
  }

  loadAuthors() {
    this.authorList = this.authorService.getAuthors();
  }

  submitBook() {
    if (this.editing) {
      this.bookService.updateBook(this.book);
    } else {
      this.bookService.addBook(this.book);
    }
    this.loadBooks();
    this.book = this.resetBook();
    this.editing = false;
  }
  
  editBook(b: Book) {
    this.book = { ...b };
    this.editing = true;
  }

  cancelEdit() {
    this.book = this.resetBook();
    this.editing = false;
  }

  deleteBook(id: number) {
    this.bookService.deleteBook(id);
    this.loadBooks();
  }

  getAuthorName(authorId: number) {
    return this.authorList.find(a => a.id === authorId)?.name || 'Unknown';
  }

  resetBook(): Book {
    return { id: 0, title: '', year: 2023, genre: '', authorId: 0 };
  }
}