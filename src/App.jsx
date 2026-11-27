
import { useState } from 'react';
import BookList from './components/BookList/BookList';
import BookDetails from './components/BookDetails/BookDetails';
import './App.css';

const API_URL = 'https://potterapi-fedeperin.vercel.app/en/books';

function App() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  async function buscarLivros() {
    setLoading(true);
    setError('');
    setSearched(true);
    setSelectedBook(null);

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error('Não foi possível consultar os livros.');
      }

      const data = await response.json();

      // A API pode retornar uma lista diretamente ou dentro de "books".
      const lista = Array.isArray(data)
        ? data
        : Array.isArray(data.books)
          ? data.books
          : [];

      if (lista.length === 0) {
        throw new Error('Nenhum livro foi encontrado na resposta da API.');
      }

      setBooks(lista);
    } catch (err) {
      setBooks([]);
      setError(
        err.message || 'Ocorreu um erro ao carregar os livros.'
      );
    } finally {
      setLoading(false);
    }
  }

  function selecionarLivro(book) {
    setSelectedBook(book);
  }

  return (
    <main className="app">
      <header className="header">
        <span className="header-icon">⚯</span>
        <p className="subtitle">Um universo de histórias</p>
        <h1>Catálogo de Livros</h1>
        <h2>Harry Potter</h2>
        <p className="description">
          Explore os livros da saga e descubra os detalhes de cada história.
        </p>

        <button
          className="search-button"
          onClick={buscarLivros}
          disabled={loading}
        >
          {loading ? 'Buscando...' : 'Buscar Livros'}
        </button>
      </header>

      {loading && (
        <p className="status-message">
          Carregando livros...
        </p>
      )}

      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}

      <section className="catalog">
        <div className="list-section">
          <h2>Livros disponíveis</h2>

          {!searched && (
            <p className="empty-message">
              Clique em Buscar Livros para carregar o catálogo.
            </p>
          )}

          {searched && !loading && !error && (
            <BookList
              books={books}
              onSelectBook={selecionarLivro}
              selectedBook={selectedBook}
            />
          )}
        </div>

        <div className="details-section">
          <h2>Detalhes do livro</h2>
          <BookDetails book={selectedBook} />
        </div>
      </section>

      <footer className="footer">
        <p>Potter Books · Catálogo de livros Harry Potter</p>
        <p>Projeto acadêmico desenvolvido com React.</p>
      </footer>
    </main>
  );
}

export default App;
