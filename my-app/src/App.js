import BookForm from "./components/BookForm";
import BookList from "./components/BookList";
import BookSearch from "./components/BookSearch";
import {
  addBook,
  deleteBook,
  getBooksPage,
  searchBook,
  updateBook,
} from "./api/books";
import { useEffect, useState } from "react";

export default function App() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const pageSize = 3;

  async function loadBooks(pageToLoad = page) {
    try {
      setError("");
      const result = await getBooksPage(pageToLoad, pageSize);

      setBooks(result.content);
      setPage(result.number);
      setTotalPages(result.totalPages);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadBooks(page);
  }, [page]);

  async function handleSave(form) {
    try {
      setError("");
      setMessage("");

      if (selectedBook) {
        await updateBook({ ...form, id: selectedBook.id });
        setMessage("Book updated successfully!");
        setSelectedBook(null);
      } else {
        await addBook(form);
        setMessage("Book added successfully!");
      }

      if (page === 0) {
        await loadBooks(0);
      } else {
        setPage(0);
      }
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSearch(title) {
    if (!title) {
      setError("Search ke liye book title likhein.");
      return;
    }

    try {
      setError("");
      setMessage("");

      const result = await searchBook(title);
      setBooks(result ? [result] : []);
      setPage(0);
      setTotalPages(1);
    } catch (err) {
      setBooks([]);
      setPage(0);
      setTotalPages(1);
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    try {
      setError("");
      setMessage("");

      await deleteBook(id);
      setMessage("Book deleted.");

      if (books.length === 1 && page > 0) {
        setPage(page - 1);
      } else {
        await loadBooks(page);
      }
    } catch (err) {
      setError(err.message);
    }
  }

  return (
      <main>
        <h1>Book Manager</h1>

        {message && <p>{message}</p>}
        {error && <p role="alert">Error: {error}</p>}

        <BookForm
            selectedBook={selectedBook}
            onSave={handleSave}
            onCancel={() => setSelectedBook(null)}
        />

        <BookSearch
            onSearch={handleSearch}
            onShowAll={() => setPage(0)}
        />

        <BookList
            books={books}
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
            onEdit={setSelectedBook}
            onDelete={handleDelete}
        />
      </main>
  );
}