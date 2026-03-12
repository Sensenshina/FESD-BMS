import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { routes } from './app.routes';
import { BookComponent } from './components/book/book';
import { AuthorComponent } from './components/author/author';

@NgModule({
  declarations: [BookComponent, AuthorComponent],
  imports: [BrowserModule, RouterModule.forRoot(routes)],
  bootstrap: [BookComponent]
})
export class AppModule {}