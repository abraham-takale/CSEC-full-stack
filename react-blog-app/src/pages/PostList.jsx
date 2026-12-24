import { Link } from "react-router-dom";

function PostList({ posts, loading, error }) {
  if (loading) return <p>Loading posts...</p>;
  if (error) return <p className="error">{error}</p>;
  if (posts.length === 0) return <p>No posts yet.</p>;

  return (
    <>
      <h1>Posts</h1>
      {posts.map((post) => (
        <article key={post.id} className="card">
          <h2>
            <Link to={`/posts/${post.id}`}>{post.title}</Link>
          </h2>
          <p>{post.body}</p>
        </article>
      ))}
    </>
  );
}

export default PostList;
