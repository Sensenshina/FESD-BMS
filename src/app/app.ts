import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { routes } from './app.routes';
import { BookComponent } from './components/book/book';
import { AuthorComponent } from './components/author/author';
import { FormsModule } from '@angular/forms';

@NgModule({
  imports: [BrowserModule, RouterModule.forRoot(routes), FormsModule, BookComponent, AuthorComponent],

})
export class AppModule {}