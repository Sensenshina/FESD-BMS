import { Component } from '@angular/core';
import { Author } from '../../models/author.model';
import { AuthorService } from '../../services/author.service';

@Component({
  selector: 'app-author',
  templateUrl: './author.html',
  styleUrls: ['./author.css']
})
export class AuthorComponent {
  authors: Author[] = [];
  author: Author = this.resetAuthor();
  editing: boolean = false;

  constructor(private authorService: AuthorService) {
    this.loadAuthors();
  }

  loadAuthors() {
    this.authors = this.authorService.getAuthors();
  }

  submitAuthor() {
    if (this.editing) {
      this.authorService.updateAuthor(this.author);
    } else {
      this.authorService.addAuthor(this.author);
    }
    this.loadAuthors();
    this.author = this.resetAuthor();
    this.editing = false;
  }

  editAuthor(a: Author) {
    this.author = { ...a };
    this.editing = true;
  }

  cancelEdit() {
    this.author = this.resetAuthor();
    this.editing = false;
  }

  deleteAuthor(id: number) {
    this.authorService.deleteAuthor(id);
    this.loadAuthors();
  }

  resetAuthor(): Author {
    return { id: 0, name: '', bio: '' };
  }
}