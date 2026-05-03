import { useState, useEffect, useRef } from "react";

const GOOGLE_BOOKS_API = "https://www.googleapis.com/books/v1/volumes";

const GENRES = [
  { id: "fiction", label: "Ficción", emoji: "🌌" },
  { id: "romance", label: "Romance", emoji: "💘" },
  { id: "mystery", label: "Misterio", emoji: "🔍" },
  { id: "science", label: "Ciencia", emoji: "🔬" },
  { id: "history", label: "Historia", emoji: "📜" },
  { id: "fantasy", label: "Fantasía", emoji: "🧙" },
  { id: "horror", label: "Terror", emoji: "👻" },
  { id: "biography", label: "Biografía", emoji: "👤" },
  { id: "poetry", label: "Poesía", emoji: "🌹" },
  { id: "philosophy", label: "Filosofía", emoji: "🧠" },
  { id: "adventure", label: "Aventura", emoji: "⚔️" },
  { id: "children", label: "Infantil", emoji: "🧸" },
];

const SAMPLE_USER_BOOKS = [
  {
    id: "user-1",
    title: "El jardín de los sueños",
    author: "Ana López",
    genre: "fantasy",
    cover: null,
    description: "Un mundo donde los sueños se vuelven realidad...",
    content: "Capítulo 1\n\nEra una mañana como ninguna otra cuando María descubrió el jardín secreto detrás de la vieja casa abandonada...",
    isUserBook: true,
    likes: 42,
    reads: 128,
  },
];

function generateGradient(title) {
  const colors = [
    ["#ff6b6b", "#feca57"],
    ["#48dbfb", "#ff9ff3"],
    ["#54a0ff", "#5f27cd"],
    ["#1dd1a1", "#10ac84"],
    ["#ff9f43", "#ee5a24"],
    ["#c8d6e5", "#8395a7"],
    ["#fd79a8", "#e84393"],
    ["#6c5ce7", "#a29bfe"],
  ];
  const idx = title.charCodeAt(0) % colors.length;
  return `linear-gradient(135deg, ${colors[idx][0]}, ${colors[idx][1]})`;
}

function BookCard({ book, onClick }) {
  const cover = book.thumbnail || book.cover;
  return (
    <div onClick={() => onClick(book)} style={{
      cursor: "pointer",
      borderRadius: "16px",
      overflow: "hidden",
      background: "#1a1a2e",
      border: "1px solid rgba(255,255,255,0.08)",
      transition: "transform 0.2s, box-shadow 0.2s",
      boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 12px 32px rgba(0,0,0,0.5)"; }}
    onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,0.3)"; }}
    >
      <div style={{ height: "180px", position: "relative", overflow: "hidden" }}>
        {cover ? (
          <img src={cover} alt={book.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          <div style={{ width: "100%", height: "100%", background: generateGradient(book.title), display: "flex", alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: "48px" }}>📖</span>
          </div>
        )}
        {book.isUserBook && (
          <div style={{ position: "absolute", top: "8px", right: "8px", background: "#f39c12", color: "#000", fontSize: "10px", fontWeight: "700", padding: "2px 8px", borderRadius: "20px", fontFamily: "'Courier New', monospace" }}>MIO</div>
        )}
      </div>
      <div style={{ padding: "12px" }}>
        <div style={{ fontFamily: "'Georgia', serif", fontSize: "14px", fontWeight: "700", color: "#eee", marginBottom: "4px", lineHeight: "1.3", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{book.title}</div>
        <div style={{ fontSize: "12px", color: "#aaa", fontFamily: "monospace" }}>{book.author || "Desconocido"}</div>
        {book.isUserBook && (
          <div style={{ marginTop: "8px", display: "flex", gap: "10px" }}>
            <span style={{ fontSize: "11px", color: "#aaa" }}>❤️ {book.likes}</span>
            <span style={{ fontSize: "11px", color: "#aaa" }}>👁 {book.reads}</span>
          </div>
        )}
      </div>
    </div>
  );
}

function ReadingModal({ book, onClose }) {
  const [fontSize, setFontSize] = useState(18);
  const [progress, setProgress] = useState(0);
  const contentRef = useRef(null);

  const content = book.content || book.description || "Este libro no tiene contenido de vista previa disponible en Google Books. Visita la biblioteca para leer la versión completa.";

  const handleScroll = () => {
    if (!contentRef.current) return;
    const el = contentRef.current;
    const p = (el.scrollTop / (el.scrollHeight - el.clientHeight)) * 100;
    setProgress(Math.min(100, Math.round(p)));
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.9)", zIndex: 1000, display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: "100%", maxWidth: "720px", height: "100%", display: "flex", flexDirection: "column", background: "#0f0f1a" }}>
        {/* Header */}
        <div style={{ padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", gap: "12px" }}>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#aaa", fontSize: "20px", cursor: "pointer" }}>←</button>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: "14px", fontFamily: "'Georgia', serif", color: "#eee", fontWeight: "700", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{book.title}</div>
            <div style={{ fontSize: "11px", color: "#888" }}>{book.author}</div>
          </div>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <button onClick={() => setFontSize(f => Math.max(12, f - 2))} style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "#eee", width: "28px", height: "28px", borderRadius: "6px", cursor: "pointer", fontSize: "14px" }}>A-</button>
            <button onClick={() => setFontSize(f => Math.min(30, f + 2))} style={{ background: "rgba(255,255,255,0.1)", border: "none", color: "#eee", width: "28px", height: "28px", borderRadius: "6px", cursor: "pointer", fontSize: "14px" }}>A+</button>
          </div>
        </div>
        {/* Progress bar */}
        <div style={{ height: "3px", background: "rgba(255,255,255,0.1)" }}>
          <div style={{ height: "100%", width: `${progress}%`, background: "linear-gradient(90deg, #f39c12, #e74c3c)", transition: "width 0.3s" }} />
        </div>
        {/* Content */}
        <div ref={contentRef} onScroll={handleScroll} style={{ flex: 1, overflowY: "auto", padding: "32px 28px", color: "#ddd", fontSize: `${fontSize}px`, fontFamily: "'Georgia', serif", lineHeight: "1.9", letterSpacing: "0.3px" }}>
          {book.thumbnail && <img src={book.thumbnail} alt="" style={{ float: "right", margin: "0 0 16px 20px", width: "120px", borderRadius: "8px", boxShadow: "0 4px 20px rgba(0,0,0,0.4)" }} />}
          <h2 style={{ fontFamily: "'Georgia', serif", fontSize: `${fontSize + 6}px`, color: "#f0e0c0", marginBottom: "8px" }}>{book.title}</h2>
          <p style={{ color: "#888", marginBottom: "32px", fontSize: `${fontSize - 2}px` }}>por {book.author || "Desconocido"}</p>
          <div style={{ whiteSpace: "pre-wrap" }}>{content}</div>
        </div>
        <div style={{ padding: "10px 20px", borderTop: "1px solid rgba(255,255,255,0.08)", textAlign: "center", fontSize: "12px", color: "#666" }}>{progress}% leído</div>
      </div>
    </div>
  );
}

function BookCreator({ onSave, onClose, editBook }) {
  const [title, setTitle] = useState(editBook?.title || "");
  const [author, setAuthor] = useState(editBook?.author || "");
  const [genre, setGenre] = useState(editBook?.genre || "fiction");
  const [description, setDescription] = useState(editBook?.description || "");
  const [content, setContent] = useState(editBook?.content || "");
  const [step, setStep] = useState(1);

  const handleSave = () => {
    if (!title.trim()) return;
    onSave({
      id: editBook?.id || `user-${Date.now()}`,
      title: title.trim(),
      author: author.trim() || "Anónimo",
      genre,
      description: description.trim(),
      content: content.trim(),
      isUserBook: true,
      likes: editBook?.likes || 0,
      reads: editBook?.reads || 0,
      cover: null,
    });
    onClose();
  };

  const inputStyle = {
    width: "100%",
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: "10px",
    padding: "12px 14px",
    color: "#eee",
    fontSize: "15px",
    fontFamily: "'Georgia', serif",
    outline: "none",
    boxSizing: "border-box",
    resize: "vertical",
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.95)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: "16px" }}>
      <div style={{ width: "100%", maxWidth: "680px", maxHeight: "90vh", background: "#0f0f1a", borderRadius: "20px", border: "1px solid rgba(255,165,0,0.3)", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "20px 24px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <div style={{ fontSize: "20px", fontFamily: "'Georgia', serif", color: "#f39c12", fontWeight: "700" }}>✍️ {editBook ? "Editar libro" : "Crear mi libro"}</div>
            <div style={{ fontSize: "12px", color: "#888", marginTop: "2px" }}>Paso {step} de 2</div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#888", fontSize: "22px", cursor: "pointer" }}>✕</button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "24px" }}>
          {step === 1 ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div>
                <label style={{ fontSize: "12px", color: "#f39c12", letterSpacing: "1px", textTransform: "uppercase", fontFamily: "monospace", display: "block", marginBottom: "6px" }}>Título *</label>
                <input value={title} onChange={e => setTitle(e.target.value)} placeholder="El título de tu obra" style={{ ...inputStyle, resize: "none" }} />
              </div>
              <div>
                <label style={{ fontSize: "12px", color: "#f39c12", letterSpacing: "1px", textTransform: "uppercase", fontFamily: "monospace", display: "block", marginBottom: "6px" }}>Autor</label>
                <input value={author} onChange={e => setAuthor(e.target.value)} placeholder="Tu nombre o pseudónimo" style={{ ...inputStyle, resize: "none" }} />
              </div>
              <div>
                <label style={{ fontSize: "12px", color: "#f39c12", letterSpacing: "1px", textTransform: "uppercase", fontFamily: "monospace", display: "block", marginBottom: "8px" }}>Género</label>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "8px" }}>
                  {GENRES.map(g => (
                    <button key={g.id} onClick={() => setGenre(g.id)} style={{ background: genre === g.id ? "rgba(243,156,18,0.2)" : "rgba(255,255,255,0.04)", border: `1px solid ${genre === g.id ? "#f39c12" : "rgba(255,255,255,0.1)"}`, borderRadius: "10px", padding: "8px 4px", cursor: "pointer", color: genre === g.id ? "#f39c12" : "#aaa", fontSize: "13px", display: "flex", flexDirection: "column", alignItems: "center", gap: "2px" }}>
                      <span style={{ fontSize: "18px" }}>{g.emoji}</span>
                      <span style={{ fontFamily: "monospace", fontSize: "11px" }}>{g.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label style={{ fontSize: "12px", color: "#f39c12", letterSpacing: "1px", textTransform: "uppercase", fontFamily: "monospace", display: "block", marginBottom: "6px" }}>Sinopsis</label>
                <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="¿De qué trata tu libro?" rows={3} style={inputStyle} />
              </div>
            </div>
          ) : (
            <div>
              <label style={{ fontSize: "12px", color: "#f39c12", letterSpacing: "1px", textTransform: "uppercase", fontFamily: "monospace", display: "block", marginBottom: "8px" }}>Contenido del libro</label>
              <textarea value={content} onChange={e => setContent(e.target.value)} placeholder={"Capítulo 1\n\nEscribe aquí tu historia...\n\nCada párrafo puede separarse con una línea en blanco.\n\nDeja volar tu imaginación..."} rows={18} style={{ ...inputStyle, lineHeight: "1.7" }} />
              <div style={{ fontSize: "12px", color: "#666", marginTop: "8px", textAlign: "right" }}>{content.length} caracteres · ~{Math.ceil(content.split(" ").length / 200)} min de lectura</div>
            </div>
          )}
        </div>
        <div style={{ padding: "16px 24px", borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", gap: "10px", justifyContent: "flex-end" }}>
          {step === 2 && <button onClick={() => setStep(1)} style={{ background: "rgba(255,255,255,0.08)", border: "none", color: "#eee", padding: "10px 20px", borderRadius: "10px", cursor: "pointer", fontSize: "14px" }}>← Atrás</button>}
          {step === 1 ? (
            <button onClick={() => title.trim() && setStep(2)} style={{ background: title.trim() ? "linear-gradient(135deg, #f39c12, #e74c3c)" : "rgba(255,255,255,0.1)", border: "none", color: "#fff", padding: "10px 24px", borderRadius: "10px", cursor: title.trim() ? "pointer" : "not-allowed", fontSize: "14px", fontWeight: "700" }}>
              Siguiente → Escribir
            </button>
          ) : (
            <button onClick={handleSave} style={{ background: "linear-gradient(135deg, #f39c12, #e74c3c)", border: "none", color: "#fff", padding: "10px 24px", borderRadius: "10px", cursor: "pointer", fontSize: "14px", fontWeight: "700" }}>
              💾 Publicar libro
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function BookVerseApp() {
  const [view, setView] = useState("home"); // home | library | mybooks | search
  const [books, setBooks] = useState([]);
  const [userBooks, setUserBooks] = useState(SAMPLE_USER_BOOKS);
  const [loading, setLoading] = useState(false);
  const [selectedGenre, setSelectedGenre] = useState("fiction");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [activeBook, setActiveBook] = useState(null);
  const [showCreator, setShowCreator] = useState(false);
  const [editBook, setEditBook] = useState(null);
  const [featuredBooks, setFeaturedBooks] = useState([]);
  const [searchInput, setSearchInput] = useState("");

  const fetchBooks = async (query, genre) => {
    setLoading(true);
    const q = query || genre || "popular books";
    try {
      const res = await fetch(`${GOOGLE_BOOKS_API}?q=${encodeURIComponent(q)}&maxResults=20&langRestrict=es&printType=books&key=`);
      const data = await res.json();
      const items = (data.items || []).map(item => ({
        id: item.id,
        title: item.volumeInfo?.title || "Sin título",
        author: (item.volumeInfo?.authors || ["Desconocido"]).join(", "),
        description: item.volumeInfo?.description || "",
        thumbnail: item.volumeInfo?.imageLinks?.thumbnail?.replace("http://", "https://"),
        genre,
        previewLink: item.volumeInfo?.previewLink,
        pageCount: item.volumeInfo?.pageCount,
        publishedDate: item.volumeInfo?.publishedDate,
        categories: item.volumeInfo?.categories,
        rating: item.volumeInfo?.averageRating,
      }));
      return items;
    } catch {
      return [];
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      const featured = await fetchBooks("bestseller", "fiction");
      setFeaturedBooks(featured.slice(0, 6));
    })();
  }, []);

  const loadGenre = async (genre) => {
    setSelectedGenre(genre);
    setView("library");
    const results = await fetchBooks(genre, genre);
    setBooks(results);
  };

  const handleSearch = async () => {
    if (!searchInput.trim()) return;
    setSearchQuery(searchInput);
    setView("search");
    const results = await fetchBooks(searchInput, "search");
    setSearchResults(results);
  };

  const saveUserBook = (book) => {
    setUserBooks(prev => {
      const exists = prev.find(b => b.id === book.id);
      if (exists) return prev.map(b => b.id === book.id ? book : b);
      return [book, ...prev];
    });
  };

  const deleteUserBook = (id) => {
    setUserBooks(prev => prev.filter(b => b.id !== id));
  };

  const navStyle = (v) => ({
    background: "none",
    border: "none",
    color: view === v ? "#f39c12" : "#888",
    fontSize: "11px",
    cursor: "pointer",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "3px",
    padding: "4px 8px",
    fontFamily: "monospace",
    transition: "color 0.2s",
  });

  return (
    <div style={{ minHeight: "100vh", background: "#080814", color: "#eee", fontFamily: "system-ui, sans-serif", display: "flex", flexDirection: "column", position: "relative" }}>
      {/* Background texture */}
      <div style={{ position: "fixed", inset: 0, backgroundImage: "radial-gradient(ellipse at 20% 50%, rgba(120,40,200,0.05) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(243,156,18,0.04) 0%, transparent 50%)", pointerEvents: "none", zIndex: 0 }} />

      {/* Top bar */}
      <div style={{ position: "sticky", top: 0, background: "rgba(8,8,20,0.95)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.06)", zIndex: 100, padding: "12px 20px", display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{ fontSize: "22px", fontFamily: "'Georgia', serif", fontWeight: "700", background: "linear-gradient(135deg, #f39c12, #e74c3c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>📚 BookVerse</div>
        <div style={{ flex: 1, display: "flex", gap: "8px" }}>
          <input
            value={searchInput}
            onChange={e => setSearchInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && handleSearch()}
            placeholder="Buscar libros, autores..."
            style={{ flex: 1, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: "10px", padding: "8px 14px", color: "#eee", fontSize: "14px", outline: "none" }}
          />
          <button onClick={handleSearch} style={{ background: "linear-gradient(135deg, #f39c12, #e74c3c)", border: "none", borderRadius: "10px", padding: "8px 14px", color: "#fff", cursor: "pointer", fontSize: "14px" }}>🔍</button>
        </div>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, overflowY: "auto", position: "relative", zIndex: 1, paddingBottom: "70px" }}>
        
        {/* HOME */}
        {view === "home" && (
          <div>
            {/* Hero */}
            <div style={{ padding: "32px 20px 24px", textAlign: "center" }}>
              <div style={{ fontSize: "36px", fontFamily: "'Georgia', serif", fontWeight: "900", background: "linear-gradient(135deg, #f39c12 20%, #e74c3c 80%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", lineHeight: "1.2", marginBottom: "10px" }}>
                Tu biblioteca<br />infinita
              </div>
              <p style={{ color: "#888", fontSize: "15px", maxWidth: "320px", margin: "0 auto 24px" }}>Miles de libros gratis + escribe el tuyo propio</p>
              <button onClick={() => { setShowCreator(true); setEditBook(null); }} style={{ background: "linear-gradient(135deg, #f39c12, #e74c3c)", border: "none", color: "#fff", padding: "12px 28px", borderRadius: "50px", fontSize: "15px", fontWeight: "700", cursor: "pointer", boxShadow: "0 4px 20px rgba(243,156,18,0.4)" }}>
                ✍️ Escribir mi libro
              </button>
            </div>

            {/* Featured */}
            
