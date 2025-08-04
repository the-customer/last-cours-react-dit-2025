import { useState, useEffect } from "react";
import { getPosts, createPost, updatePost, deletePost, getPost } from "../api";

export default function usePosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Charger les posts
  const fetchPosts = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await getPosts();
      setPosts(res.data);
    } catch {
      setError("Erreur lors du chargement des données");
    } finally {
      setLoading(false);
    }
  };

  //get post by id
  const getPostById = async (id) => {
    setLoading(true);
    setError("");
    try {
      const res = await getPost(id);
      setPosts(res.data);
    } catch {
      setError("Erreur lors du chargement des données");
    } finally {
      setLoading(false);
    }
  }

  // Ajouter un post
  const addPost = async (data) => {
    try {
      const res = await createPost(data);
      setPosts((prev) => [...prev, res.data]);
    } catch {
      setError("Erreur lors de l'ajout");
    }
  };

  // Modifier un post
  const editPost = async (id, data) => {
    try {
      const res = await updatePost(id, data);
      setPosts((prev) => prev.map((p) => (p.id === id ? res.data : p)));
    } catch {
      setError("Erreur lors de la modification");
    }
  };

  // Supprimer un post
  const removePost = async (id) => {
    try {
      await deletePost(id);
      setPosts((prev) => prev.filter((p) => p.id !== id));
    } catch {
      setError("Erreur lors de la suppression");
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);


  return { posts, loading, error, fetchPosts, addPost, editPost, removePost, getPostById };
}
