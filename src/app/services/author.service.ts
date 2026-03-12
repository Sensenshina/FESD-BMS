import { Author } from '../models/author.model';
export class AuthorService {
  private authors: Author[] = [
    { id: 1, name: 'Author 1', bio: 'Bio 1' }
  ];
  getAuthors(): Author[] { return this.authors; }
  addAuthor(author: Author) {
    author.id = Date.now();
    this.authors.push({ ...author });
  }
  updateAuthor(author: Author) {
    const i = this.authors.findIndex(a => a.id === author.id);
    if (i > -1) this.authors[i] = { ...author };
  }
  deleteAuthor(id: number) {
    this.authors = this.authors.filter(a => a.id !== id);
  }
}