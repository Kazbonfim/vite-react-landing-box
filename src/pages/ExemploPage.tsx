// Exemplo: axios GET + Link para rota com parâmetro
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchPosts, type Post } from "../api/client.ts";
import styles from "../styles/exemplo.module.css";

export default function ExemploPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetchPosts()
      .then((data) => {
        if (!cancelled) setPosts(data);
      })
      .catch(() => {
        if (!cancelled) setError("Não foi possível carregar os posts.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) return <p className={styles.muted}>Carregando...</p>;
  if (error) return <p className={styles.error}>{error}</p>;

  return (
    <section>
      <h1 className={styles.title}>Exemplo — axios + react-router</h1>
      <p className={styles.muted}>
        Lista de posts via GET. Clique em um item para ver <code>useParams</code> na rota{" "}
        <code>/exemplo/:postId</code>.
      </p>
      <ul className={styles.list}>
        {posts.map((post) => (
          <li key={post.id}>
            <Link to={`/exemplo/${post.id}`} className={styles.itemLink}>
              {post.title}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
