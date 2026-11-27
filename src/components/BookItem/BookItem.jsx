
import './BookItem.css';

function obterAno(data) {
  if (!data) return 'Ano não informado';

  const ano = new Date(data).getFullYear();

  return Number.isNaN(ano) ? 'Ano não informado' : ano;
}

function BookItem({ book, onSelectBook, selected }) {
  const year = obterAno(book.releaseDate);

  return (
    <li className="book-item">
      <button
        type="button"
        className={`book-item-button ${selected ? 'selected' : ''}`}
        onClick={() => onSelectBook(book)}
      >
        <strong>{book.title || 'Título não informado'}</strong>
        <span>Ano: {year}</span>
      </button>
    </li>
  );
}

export default BookItem;
