import React from "react";

export default function MovieList({ movies, onDelete }) {
  if (!movies || movies.length === 0) return <p>Nenhum filme cadastrado 😅</p>;

  return (
    <ul style={{ listStyle: "none", padding: 0 }}>
      {movies.map((m) => (
        <li
          key={m.id}
          style={{
            background: "#e0f7fa",
            margin: "10px auto",
            padding: "10px",
            borderRadius: "8px",
            width: "70%",
            textAlign: "center",
          }}
        >
          {m.image && (
            <img
              src={m.image}
              alt={m.title}
              style={{
                width: "120px",
                borderRadius: "8px",
                marginBottom: "8px",
              }}
            />
          )}
          <div>
            <strong>{m.title}</strong> ({m.year})
          </div>
          <button
            onClick={() => onDelete(m.id)}
            style={{
              marginTop: 5,
              background: "red",
              color: "white",
              border: "none",
              borderRadius: 4,
              cursor: "pointer",
            }}
          >
            ❌
          </button>
        </li>
      ))}
    </ul>
  );
}
