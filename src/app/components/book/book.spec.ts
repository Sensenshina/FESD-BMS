import { BookComponent } from './book';
import { BookService } from '../../services/book.service';
describe('BookComponent', () => {
  let component: BookComponent;
  let bookService: BookService;
  beforeEach(() => {
    bookService = new BookService();
    component = new BookComponent(bookService, null as any);
  });
  it('should initialize without error', () => {
    expect(component).toBeTruthy();
  });
});