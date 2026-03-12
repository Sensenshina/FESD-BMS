import { AuthorComponent } from './author';
import { AuthorService } from '../../services/author.service';
describe('AuthorComponent', () => {
  let component: AuthorComponent;
  let authorService: AuthorService;
  beforeEach(() => {
    authorService = new AuthorService();
    component = new AuthorComponent(authorService);
  });
  it('should initialize without error', () => {
    expect(component).toBeTruthy();
  });
});