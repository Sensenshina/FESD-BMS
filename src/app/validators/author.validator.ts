export function validateAuthor(author: any): string[] {
  const errors: string[] = [];
  if (!author.name) errors.push('Name required');
  return errors;
}