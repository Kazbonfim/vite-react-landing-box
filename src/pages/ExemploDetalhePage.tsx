// Exemplo: useParams + axios GET por id
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { fetchPost, type Post } from "../api/client.ts";
import styles from "../styles/exemplo.module.css";

export default function ExemploDetalhePage() {
  const { postId } = useParams<{ postId: string }>();
  const id = Number(postId);

  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!Number.isFinite(id)) {
      setError("ID inválido.");
      setLoading(false);
      return;
    }

    let cancelled = false;

    fetchPost(id)
      .then((data) => {
        if (!cancelled) setPost(data);
      })
      .catch(() => {
        if (!cancelled) setError("Post não encontrado.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) return <p className={styles.muted}>Carregando...</p>;
  if (error) return <p className={styles.error}>{error}</p>;
  if (!post) return null;

  return (
    <article>
      <p className={styles.muted}>
        <Link to="/exemplo" className={styles.navLink}>
          ← Voltar à lista
        </Link>
      </p>
      <h1 className={styles.title}>{post.title}</h1>
      <p>{post.body}</p>
      <p className={styles.muted}>
        Post #{post.id} · userId {post.userId}
      </p>
    </article>
  );
}
