
import './BookDetails.css';

function obterAno(data) {
  if (!data) return 'Ano não informado';

  const ano = new Date(data).getFullYear();

  return Number.isNaN(ano) ? 'Ano não informado' : ano;
}

function BookDetails({ book }) {
  if (!book) {
    return (
      <p className="select-message">
        Selecione um livro para visualizar os detalhes.
      </p>
    );
  }

  return (
    <article className="book-details">
      {book.cover ? (
        <img
          className="book-cover"
          src={book.cover}
          alt={`Capa do livro ${book.title}`}
          onError={(event) => {
            event.currentTarget.style.display = 'none';
          }}
        />
      ) : (
        <div className="cover-placeholder">
          Capa não disponível
        </div>
      )}

      <div className="book-information">
        <h3>{book.title || 'Título não informado'}</h3>

        <p>
          <strong>Ano de publicação:</strong>{' '}
          {obterAno(book.releaseDate)}
        </p>

        <p>
          <strong>Número de páginas:</strong>{' '}
          {book.pages ?? 'Não informado'}
        </p>

        <div className="book-description">
          <strong>Descrição:</strong>
          <p>
            {book.description || 'Descrição não disponível.'}
          </p>
        </div>
      </div>
    </article>
  );
}

export default BookDetails;
