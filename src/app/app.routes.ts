import { Routes } from '@angular/router';
import { AuthorComponent } from './components/author/author';
import { BookComponent } from './components/book/book';

export const routes: Routes = [
  { path: 'authors', component: AuthorComponent },
  { path: 'books', component: BookComponent },
  { path: '', redirectTo: 'books', pathMatch: 'full' }
];