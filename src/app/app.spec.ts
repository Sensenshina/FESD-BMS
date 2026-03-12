import { BookComponent } from './components/book/book';
import { AuthorComponent } from './components/author/author';
describe('App', () => {
  it('BookComponent should be created', () => {
    expect(new BookComponent(null as any, null as any)).toBeTruthy();
  });
  it('AuthorComponent should be created', () => {
    expect(new AuthorComponent(null as any)).toBeTruthy();
  });
});