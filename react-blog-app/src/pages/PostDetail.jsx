import { useParams, Link } from "react-router-dom";

function PostDetail({ posts, loading, error }) {
  const { id } = useParams();

  if (loading) return <p>Loading post...</p>;
  if (error) return <p className="error">{error}</p>;

  const post = posts.find((p) => p.id === Number(id));

  if (!post) return <p>Post not found.</p>;

  return (
    <article className="card">
      <h1>{post.title}</h1>
      <p>{post.body}</p>
      <Link to="/">← Back to posts</Link>
    </article>
  );
}

export default PostDetail;
