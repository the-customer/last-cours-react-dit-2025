import React, { useState } from "react";
import usePosts from "./hooks/usePosts";

function App() {
  const { posts, loading, error, addPost, editPost, removePost } = usePosts();

  const [formData, setFormData] = useState({ title: "", content: "" });
  const [editId, setEditId] = useState(null);
  const [show, setShow] = useState(false);

  const handleSubmit = () => {
    if (!formData.title || !formData.content) {
      alert("Champs requis !");
      return;
    }
    if (editId) {
      editPost(editId, formData);
      setEditId(null);
    } else {
      addPost(formData);
    }
    setFormData({ title: "", content: "" });
  };



  const handleEdit = (post, show = false) => {
    if (!show) {
      setEditId(post.id);
    }
    setShow(show);
    setFormData({ title: post.title, content: post.content });

  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>📚 CRUD Post</h1>

      {loading && <p>⏳ Chargement...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Formulaire */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Titre"
          value={formData.title}
          disabled={show}
          onChange={(e) =>
            setFormData({ ...formData, title: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Contenu"
          value={formData.content}
          disabled={show}
          onChange={(e) =>
            setFormData({ ...formData, content: e.target.value })
          }
        />
        {!show && <button onClick={handleSubmit}>
          {editId ? "Mettre à jour" : "Ajouter"}
        </button>}
        {editId && (
          <button
            onClick={() => {
              setEditId(null);
              setFormData({ title: "", content: "" });
            }}
          >
            Annuler
          </button>
        )}
      </div>

      {/* Liste des posts */}
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <strong>{post.title}</strong> - {post.content}{" "}
            <button onClick={() => handleEdit(post, true)}> Details</button>
            <button onClick={() => handleEdit(post)}>✏️ Modifier</button>
            <button onClick={() => removePost(post.id)}>🗑 Supprimer</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
