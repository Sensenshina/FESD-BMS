export function validateBook(book: any): string[] {
  const errors: string[] = [];
  if (!book.title) errors.push('Title is required');
  if (book.year < 0) errors.push('Year invalid');
  if (!book.genre) errors.push('Genre is required');
  if (!book.authorId) errors.push('Author required');
  return errors;
}