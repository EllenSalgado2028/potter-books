
import BookItem from '../BookItem/BookItem';
import './BookList.css';

function BookList({ books, onSelectBook, selectedBook }) {
  if (!books || books.length === 0) {
    return <p>Nenhum livro disponível.</p>;
  }

  return (
    <ul className="book-list">
      {books.map((book, index) => (
        <BookItem
          key={book.number ?? book.id ?? book.title ?? index}
          book={book}
          onSelectBook={onSelectBook}
          selected={selectedBook === book}
        />
      ))}
    </ul>
  );
}

export default BookList;
