import { useState } from "react";
import "./App.css";

// ---------- Star rating (clickable) ----------
function StarRating({ value, onChange }) {
  return (
    <div className="stars" role="radiogroup" aria-label="Rating">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={value === n}
          aria-label={`${n} star${n > 1 ? "s" : ""}`}
          className={n <= value ? "star on" : "star"}
          onClick={() => onChange(n === value ? 0 : n)} // click again to clear
        >
          ★
        </button>
      ))}
    </div>
  );
}

// ---------- Comments (Lab Task 2) ----------
function Comments({ comments, onAdd, onLike }) {
  const [text, setText] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setText("");
  }

  return (
    <div className="comments">
      <h4>Comments ({comments.length})</h4>
      <form onSubmit={handleSubmit} className="comment-form">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a comment..."
        />
        <button type="submit">Post</button>
      </form>

      <ul>
        {comments.map((c) => (
          <li key={c.id} className="comment">
            <span className="avatar">{c.author[0]}</span>
            <div className="bubble">
              <strong>{c.author}</strong>
              <p>{c.text}</p>
              <button className="like" onClick={() => onLike(c.id)}>
                ♥ {c.likes}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---------- One movie card ----------
function MovieItem({ movie, onRemove, onUpdate }) {
  const [open, setOpen] = useState(false);

  function addComment(text) {
    const comment = { id: Date.now(), author: "You", text, likes: 0 };
    onUpdate(movie.id, { comments: [...movie.comments, comment] });
  }

  function likeComment(commentId) {
    onUpdate(movie.id, {
      comments: movie.comments.map((c) =>
        c.id === commentId ? { ...c, likes: c.likes + 1 } : c
      ),
    });
  }

  return (
    <li className="movie">
      <div className="movie-head">
        <h3>{movie.title}</h3>
        <button className="remove" onClick={() => onRemove(movie.id)}>
          Remove
        </button>
      </div>

      <StarRating
        value={movie.rating}
        onChange={(rating) => onUpdate(movie.id, { rating })}
      />

      {/* Requirement 4: show the stars given, as emojis */}
      <p className="rating-emoji">
        {movie.rating > 0 ? "⭐".repeat(movie.rating) : "Not rated yet"}
        {movie.rating > 0 && <span> ({movie.rating}/5)</span>}
      </p>

      {/* Requirement 2: comment review */}
      <textarea
        className="review"
        rows={2}
        placeholder="Write your review..."
        value={movie.review}
        onChange={(e) => onUpdate(movie.id, { review: e.target.value })}
      />

      <button className="toggle" onClick={() => setOpen(!open)}>
        {open ? "Hide comments" : `Comments (${movie.comments.length})`}
      </button>
      {open && (
        <Comments
          comments={movie.comments}
          onAdd={addComment}
          onLike={likeComment}
        />
      )}
    </li>
  );
}

// ---------- App ----------
export default function App() {
  const [movies, setMovies] = useState([]);
  const [title, setTitle] = useState("");

  // Requirement 1: add a movie
  function addMovie(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;
    setMovies([
      ...movies,
      { id: Date.now(), title: trimmed, rating: 0, review: "", comments: [] },
    ]);
    setTitle("");
  }

  // Requirement 1: remove a movie
  function removeMovie(id) {
    setMovies(movies.filter((m) => m.id !== id));
  }

  function updateMovie(id, changes) {
    setMovies(movies.map((m) => (m.id === id ? { ...m, ...changes } : m)));
  }

  const totalStars = movies.reduce((sum, m) => sum + m.rating, 0);

  return (
    <main className="app">
      <h1>🎬 Movies Watch List</h1>
      <p className="summary">
        {movies.length} movie{movies.length !== 1 && "s"} · {totalStars} ⭐ given
      </p>

      <form onSubmit={addMovie} className="add-form">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Movie title..."
        />
        <button type="submit">Add movie</button>
      </form>

      {movies.length === 0 ? (
        <p className="empty">Nothing here yet. Add the first movie you watched.</p>
      ) : (
        <ul className="movie-list">
          {movies.map((m) => (
            <MovieItem
              key={m.id}
              movie={m}
              onRemove={removeMovie}
              onUpdate={updateMovie}
            />
          ))}
        </ul>
      )}
    </main>
  );
}
